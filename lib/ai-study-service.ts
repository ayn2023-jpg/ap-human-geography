import {env} from 'cloudflare:workers';
import {HttpError,one,run} from './quiz-service';
import {studyContext,tutorInstructions,TUTOR_SCHEMA,validateTutorReply,type TutorKind} from './ai-study-core';
export const aiStudyEnabled=()=>!!env.OPENAI_API_KEY;
export async function tutorResponse(s:any,input:any){
 const kind=input.kind as TutorKind;
 if(!['clue','simplify','compare','plan'].includes(kind))throw new HttpError(400,'Choose a study tool.');
 let context;try{context=studyContext(s,kind,input.index,input.questionId);}catch(e){throw new HttpError(403,(e as Error).message);}
 if(!aiStudyEnabled())throw new HttpError(503,'The AI tutor is not connected yet. Your study hints and explanations are still available.');
 const key=JSON.stringify([s.id,kind,kind==='plan'?'':input.questionId]),now=Date.now();
 const cached=await one('SELECT * FROM ai_study_requests WHERE id=? AND user_id=?',key,s.user_id);
 if(cached?.reply)return JSON.parse(cached.reply);
 if(cached)throw new HttpError(429,cached.state==='pending'?'Your tutor response is still being prepared. Please try again shortly.':'This request could not be completed. Use the study explanation or try another question.');
 // A single conditional INSERT owns both the reservation and quota decision.
 // Concurrent tabs cannot bypass it. Failed calls also count toward the quota.
 const day=Math.floor(now/86400000)*86400000;
 const claimed=await run(`INSERT OR IGNORE INTO ai_study_requests(id,user_id,session_id,created_at,state)
  SELECT ?,?,?,?,'pending' WHERE
  (SELECT COUNT(*) FROM ai_study_requests WHERE user_id=? AND created_at>=?)<30 AND
  (SELECT COUNT(*) FROM ai_study_requests WHERE session_id=?)<24 AND
  (SELECT COUNT(*) FROM ai_study_requests WHERE created_at>=?)<500`,key,s.user_id,s.id,now,s.user_id,day,s.id,day);
 if(!claimed.meta.changes){const latest=await one('SELECT reply FROM ai_study_requests WHERE id=? AND user_id=?',key,s.user_id);if(latest?.reply)return JSON.parse(latest.reply);throw new HttpError(429,'The tutor’s study limit has been reached. Your regular hints, explanations and review plan are still available.');}
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),18000);
 try{
  const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',signal:controller.signal,headers:{Authorization:`Bearer ${env.OPENAI_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({model:env.OPENAI_STUDY_MODEL||'gpt-5.4-mini',store:false,max_output_tokens:1100,reasoning:{effort:'none'},instructions:tutorInstructions(context),input:JSON.stringify(context.material),text:{format:{type:'json_schema',name:'atlas_study_help',strict:true,schema:TUTOR_SCHEMA}}})});
  if(!response.ok)throw new Error('Model request failed.');
  const result:any=await response.json();
  if(result.status!=='completed')throw new Error('Model reply incomplete.');
  const parts=(result.output||[]).filter((m:any)=>m.type==='message').flatMap((m:any)=>m.content||[]);
  if(parts.some((p:any)=>p.type==='refusal'))throw new Error('No study reply.');
  const raw=parts.filter((p:any)=>p.type==='output_text').map((p:any)=>p.text).join('');
  if(raw.length>6000)throw new Error('Model reply too large.');
  const q=kind==='plan'?null:s.data.items[input.index];
  const reply={...validateTutorReply(JSON.parse(raw),context,q?.choices[q.answer]),generated:true};
  await run("UPDATE ai_study_requests SET state='done',reply=? WHERE id=? AND user_id=?",JSON.stringify(reply),key,s.user_id);
  if(kind==='clue')await run('UPDATE quiz_sessions SET payload=json_set(payload,?,1) WHERE id=?',`$.aiClues."${q.id}"`,s.id);
  return reply;
 }catch{
  await run("UPDATE ai_study_requests SET state='failed' WHERE id=? AND user_id=?",key,s.user_id);
  throw new HttpError(503,'The tutor could not respond this time. Use the study hint or explanation, and continue when you’re ready.');
 }finally{clearTimeout(timeout);}
}
