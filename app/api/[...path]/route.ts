import {getDirectory,getProfileSharing,getPublicProfile,saveProfileSharing,updatePresence} from '../../../lib/live-presence';
import {saveProfile,getProfilePhoto} from '../../../lib/profile-service';
import {progressEpoch} from '../../../lib/progress-reset';
import {studyCollection} from '../../../lib/study-content';
import {getChatGPTUser} from '../../chatgpt-auth';
import {courseMeta,COURSES,findQuestion,courseForQuestion} from '../../../lib/courses';
import {leaderboardStatus,LEADERBOARD_QUESTION_COUNT} from '../../../lib/leaderboard-rules';
import {generateNudge} from '../../../lib/adaptive';
import {sessionCoach} from '../../../lib/study-coach';
import {HttpError,one,run,loadSession,serialize,createSession,expire,finish,accountData,getLeaderboard,answerAdaptively,quitSession} from '../../../lib/quiz-service';
export const dynamic='force-dynamic';
const json=(data:any,status=200,headers:any={})=>Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...headers}});
async function readJson(req:Request,limit:number){
 const size=Number(req.headers.get('content-length'));if(Number.isFinite(size)&&size>limit)throw new HttpError(413,'Request is too large.');
 const reader=req.body?.getReader();if(!reader)throw new HttpError(400,'Invalid request.');const parts:Uint8Array[]=[];let total=0;
 try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>limit){await reader.cancel();throw new HttpError(413,'Request is too large.');}parts.push(value);}}finally{reader.releaseLock();}
 const bytes=new Uint8Array(total);let offset=0;for(const part of parts){bytes.set(part,offset);offset+=part.length;}
 try{const parsed=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));if(!parsed||typeof parsed!=='object'||Array.isArray(parsed))throw Error();return parsed;}catch{throw new HttpError(400,'Invalid request.');}
}
function guestCookie(req:Request){return req.headers.get('cookie')?.split(';').map(s=>s.trim()).find(s=>s.startsWith('atlas_guest='))?.slice(12)||null;}
async function handle(req:Request){try{
 const path=new URL(req.url).pathname.replace('/api/','').split('/'),user=await getChatGPTUser(),uid=user?.userId||null,gid=guestCookie(req);
 if(path[0]==='profile'&&req.method==='POST'&&!uid)throw new HttpError(401,'Sign in with ChatGPT to unlock this feature.');
 let body:any={};if(req.method!=='GET'){
  if(req.headers.get('origin')!==new URL(req.url).origin)throw new HttpError(403,'This request must come from this study app.');
  if(!req.headers.get('content-type')?.includes('application/json'))throw new HttpError(415,'Use JSON requests.');
  body=await readJson(req,path[0]==='profile'?150000:16384);
 }
 const auth=()=>{if(!uid)throw new HttpError(401,'Sign in with ChatGPT to unlock this feature.');return uid;};
 if(path[0]==='profile-photo'&&path.length===2&&req.method==='GET'){auth();return await getProfilePhoto(path[1]);}
 if(path[0]==='profile-sharing'&&path.length===1){
  const id=auth();
  if(req.method==='GET')return json(await getProfileSharing(id));
  if(req.method==='POST'&&user)return json(await saveProfileSharing(id,user.email,body));
 }
 if(path[0]==='presence'&&req.method==='GET'){
  if(path[1]==='profiles'&&path.length===3)return json(await getPublicProfile(path[2],uid));
  if(path[1]==='directory'&&path.length===2){
   const params=new URL(req.url).searchParams;
   const page=Number(params.get('page')??0);
   if(!Number.isSafeInteger(page)||page<0||page>1000)throw new HttpError(400,'Invalid directory page.');
   return json(await getDirectory(params.get('show')!=='all',page));
  }
 }
 if(path[0]==='presence'&&path.length===1&&req.method==='POST'){
  const present=req.headers.get('cookie')?.match(/(?:^|;\s*)atlas_presence=([0-9a-f-]{36})(?:;|$)/i)?.[1];
  const token=present||crypto.randomUUID();
  const data=await updatePresence(uid?'account:'+uid:'guest:'+token,uid);
  return json(data,200,!uid&&!present?{'Set-Cookie':`atlas_presence=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=86400${new URL(req.url).protocol==='https:'?'; Secure':''}`}:{});
 }
 const epoch=await progressEpoch();
 if(path[0]==='bootstrap'&&req.method==='GET'){
  // Claim only the sample proved by the browser's HttpOnly cookie, once.
  if(uid&&gid){const sample=await one('SELECT id FROM quiz_sessions WHERE guest_id=? AND user_id IS NULL AND started_at>=?',gid,epoch.at);if(sample){await run('UPDATE quiz_sessions SET user_id=?,guest_id=NULL WHERE id=? AND user_id IS NULL',uid,sample.id);const claimed=await loadSession(sample.id,uid,null);if(claimed.completed_at){const p=claimed.data,correct=p.items.reduce((n:number,q:any,i:number)=>n+Number(p.answers[i]===q.answer),0);await run('INSERT OR IGNORE INTO attempts(id,user_id,module_id,mode,correct,total,elapsed_ms,completed_at,eligible) VALUES(?,?,?,?,?,?,?,?,0)',claimed.id,uid,'sample','learn',correct,10,claimed.completed_at-claimed.started_at,claimed.completed_at);}}}
  return json({signedIn:!!uid,userKey:uid,courses:courseMeta(),progressEpoch:epoch,aiStudy:false,studyCoach:true,...(uid?await accountData(uid):{})});
 }
 if(path[0]==='profile'&&path.length===1&&req.method==='POST')return json({ok:true,profile:await saveProfile(auth(),body)});
 if(path[0]==='guest'&&req.method==='POST'){
  if(uid)throw new HttpError(409,'Your account already has full access.');
  const id=gid||crypto.randomUUID(),s=await createSession(null,id,{});
  return json(serialize(s),200,{'Set-Cookie':`atlas_guest=${id}; Path=/; HttpOnly; SameSite=Strict; Max-Age=2592000${new URL(req.url).protocol==='https:'?'; Secure':''}`});
 }
 if(path[0]==='sessions'&&!path[1]&&req.method==='POST'){auth();return json(serialize(await createSession(uid,null,body)));}
 if(path[0]==='sessions'&&path[1]){
  if(path[2]==='quit'&&req.method==='POST')return json(await quitSession(path[1],auth()));
  let s=await expire(await loadSession(path[1],uid,gid));
  if(path[2]==='tutor'&&req.method==='POST'){
   let help;try{help=sessionCoach(s,body);}catch(e){throw new HttpError(403,(e as Error).message);}
   if(['clue','step'].includes(body.kind))await run('UPDATE quiz_sessions SET payload=json_set(payload,?,1) WHERE id=?',`$.coachClues."${body.questionId}"`,s.id);
   return json(help);
  }
  if(req.method==='GET')return json(serialize(s));
  if(!s.completed_at&&path[2]==='answer'&&req.method==='POST'){
   const i=body.index,choice=body.choice;if(!Number.isInteger(i)||!s.data.items[i]||!Number.isInteger(choice)||choice<0||choice>3)throw new HttpError(400,'Choose one of the four answers.');
   if(s.guest_id&&i!==Object.keys(s.data.answers).length)throw new HttpError(409,'Finish the current sample question first.');
   if(s.data.adaptive){s=await answerAdaptively(s,i,choice,body.questionId);}
   else if(s.data.answers[i]===undefined){await run('UPDATE quiz_sessions SET payload=json_set(payload,?,?) WHERE id=? AND completed_at IS NULL AND json_extract(payload,?) IS NULL',`$.answers."${i}"`,s.data.items[i].options[choice],s.id,`$.answers."${i}"`);s=await loadSession(s.id,uid,gid);}
   const answered=Object.keys(s.data.answers).length;
   if(s.guest_id&&answered>=10||s.user_id&&leaderboardStatus({
    total:s.data.items.length,answered,mode:s.mode,guest:false,timedOut:!!s.data.timedOut,
    registeredCourse:COURSES.some(c=>c.id===s.module_id),timeLimitMs:s.deadline===null?null:s.deadline-s.started_at,
    elapsedMs:Date.now()-s.started_at,fullChallenge:s.data.fullChallenge
   })==='eligible')s=await finish(s);
  }else if(!s.completed_at&&path[2]==='hint'&&req.method==='POST'){
   const i=body.index;if(s.mode==='exam')throw new HttpError(403,'Hints are available in Study mode.');if(!Number.isInteger(i)||!s.data.items[i])throw new HttpError(400,'Unknown question.');
   if(s.data.adaptive&&(i!==Object.keys(s.data.answers).length||body.questionId!==s.data.items[i].id))throw new HttpError(409,'Request a hint for the current question.');
   if(!s.data.hints.includes(String(i))){await run('UPDATE quiz_sessions SET payload=json_insert(payload,?,?) WHERE id=? AND completed_at IS NULL','$.hints[#]',String(i),s.id);s=await loadSession(s.id,uid,gid);}
  }else if(!s.completed_at&&path[2]==='nudge'&&req.method==='POST'){
   if(s.mode!=='learn')throw new HttpError(403,'Nudges are available in Study mode.');
   const i=body.index,q=s.data.items[i];if(!Number.isInteger(i)||!q||body.questionId!==q.id)throw new HttpError(400,'Choose the question you are studying.');
   if(s.data.answers[i]!==undefined||s.data.adaptive&&i!==Object.keys(s.data.answers).length||s.guest_id&&i!==Object.keys(s.data.answers).length)throw new HttpError(409,'Request a nudge before answering the current question.');
   const text=generateNudge(q,s.data.adaptive),key=`$.nudges."${q.id}"`;
   await run('UPDATE quiz_sessions SET payload=json_set(payload,?,?) WHERE id=? AND completed_at IS NULL AND json_extract(payload,?) IS NULL',key,text,s.id,key);
   s=await loadSession(s.id,uid,gid);
  }else if(!s.completed_at&&path[2]==='finish'&&req.method==='POST'){
   if(s.guest_id&&Object.keys(s.data.answers).length<10)throw new HttpError(403,'Complete the 10-question sample first.');s=await finish(s);
  }else if(!s.completed_at)throw new HttpError(404,'Action not found.');
  return json(serialize(s,body.compact===true&&['answer','hint'].includes(path[2])));
 }
 if(path[0]==='bookmarks'){
  const id=auth();if(req.method==='DELETE'){await run('DELETE FROM bookmarks WHERE user_id=? AND question_id=?',id,String(body.questionId));return json({ok:true});}
  if(req.method==='POST'){
   const module=COURSES.find(c=>c.id===body.moduleId);let q=module&&findQuestion(module.id,body.questionId);
   if(!q&&module&&typeof body.sessionId==='string'){
    const owned=await loadSession(body.sessionId,id,null),expectedModule=owned.module_id==='sample'?courseForQuestion(body.questionId):owned.module_id;
    if(expectedModule===module.id)q=owned.data.items.find((item:any)=>item.id===body.questionId);
   }
   if(!q||!module)throw new HttpError(400,'Question not found.');
   await run('INSERT OR IGNORE INTO bookmarks(user_id,question_id,module_id,snapshot,created_at) VALUES(?,?,?,?,?)',id,q.id,module.id,JSON.stringify(q),Date.now());return json({ok:true});
  }
 }
 if(path[0]==='leaderboard'&&req.method==='GET'){
  const id=auth(),params=new URL(req.url).searchParams;
  const count=Number(params.get('count')??LEADERBOARD_QUESTION_COUNT);
  if(count!==50&&count!==100)throw new HttpError(400,'Choose the 50- or 100-question board.');
  return json(await getLeaderboard(params.get('unit')||'',id,count));
 }
 if(path[0]==='library'&&req.method==='GET'){auth();const c=COURSES.find(c=>c.id===new URL(req.url).searchParams.get('unit'));if(!c)throw new HttpError(400,'Choose a course.');return json(studyCollection(c));}
 throw new HttpError(404,'Page not found.');
}catch(e){if(e instanceof HttpError)return json({error:e.message},e.status);console.error('Study API failed',e instanceof Error?e.message:'Unknown error');return json({error:'Study storage is temporarily unavailable. Please try again.'},503);}}
export const GET=handle;export const POST=handle;export const DELETE=handle;
