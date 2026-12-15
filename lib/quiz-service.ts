import {env} from 'cloudflare:workers';
import {profilePhotoUrl} from './profile-images';
import {progressEpoch} from './progress-reset';
import {initialAdaptive,advanceAdaptive,arrangeNext,difficultyOf,DIFFICULTY_LABELS,type AdaptiveState} from './adaptive';
import {COURSES,pickQuestions,pickCoreQuestions,shuffled,findQuestion,courseForQuestion,type Question} from './courses';
import {reviewCandidates} from './study-coach';
import {type BoardCount,FULL_CHALLENGE_QUESTION_COUNT,leaderboardStatus,rankingCount,LEADERBOARD_QUESTION_COUNT,LEADERBOARD_TIME_MINUTES,LEADERBOARD_TIME_MS,QUALIFYING_ATTEMPT_SQL} from './leaderboard-rules';
export class HttpError extends Error {constructor(public status:number,message:string){super(message)}}
const db=()=>{if(!env.DB)throw new HttpError(503,'Study storage is temporarily unavailable. Please try again.');return env.DB;};
export async function query(sql:string,...params:any[]){return (await db().prepare(sql).bind(...params).all()).results as any[];}
export async function one(sql:string,...params:any[]){return (await query(sql,...params))[0]||null;}
export async function run(sql:string,...params:any[]){return db().prepare(sql).bind(...params).run();}
type Item=Question&{options:number[]};
type Payload={items:Item[];answers:Record<string,number>;hints:string[];nudges?:Record<string,string>;aiClues?:Record<string,number>;coachClues?:Record<string,number>;adaptive?:AdaptiveState;timedOut?:boolean;fullChallenge?:boolean;abandoned?:boolean};
export async function loadSession(id:string,userId:string|null,guestId:string|null){
 const s=await one('SELECT * FROM quiz_sessions WHERE id=?',id);
 if(!s||!(userId&&s.user_id===userId||!userId&&guestId&&s.guest_id===guestId))throw new HttpError(404,'Session not found.');
 if(s.started_at<(await progressEpoch()).at)throw new HttpError(410,'This session is unavailable. Start a new quiz.');
 s.data=JSON.parse(s.payload) as Payload;
 if(s.data.abandoned)throw new HttpError(410,'This session was quit. Start a new quiz when you’re ready.');
 return s;
}
export async function quitSession(id:string,userId:string){
 // Deliberately load before expiry: discarding an unopened, expired session must
 // not manufacture a timed-out attempt or change the user's statistics.
 const s=await loadSession(id,userId,null);
 if(s.completed_at)throw new HttpError(409,'This session has already finished. Its results are in Recent sessions.');
 const result=await run("UPDATE quiz_sessions SET payload=json_set(payload,'$.abandoned',1),completed_at=? WHERE id=? AND user_id=? AND completed_at IS NULL",Date.now(),id,userId);
 if(!result.meta.changes)throw new HttpError(409,'This session has already finished. Refresh to see its results.');
 return {ok:true,id,discarded:true};
}
export function serialize(s:any, compact=false){
 const p=s.data as Payload,guest=!!s.guest_id,done=!!s.completed_at;
 if(p.abandoned)throw new HttpError(410,'This session was quit. Start a new quiz when you’re ready.');
 if(guest&&done)return {id:s.id,guest:true,done:true,total:10,moduleId:'sample',answered:10,items:[]};
 // Completed sessions always include full review data. Older clients continue
 // receiving the unchanged full response unless they explicitly opt in.
 const lightweight=compact&&!done;
 const serverNow=Date.now(),elapsedMs=(s.completed_at||serverNow)-s.started_at,timeLimitMs=s.deadline===null?null:s.deadline-s.started_at;
 const answered=Object.keys(p.answers).length;
 const status=leaderboardStatus({total:p.items.length,answered,mode:s.mode,guest,timedOut:!!p.timedOut,registeredCourse:COURSES.some(c=>c.id===s.module_id),timeLimitMs,elapsedMs,fullChallenge:p.fullChallenge});
 return {id:s.id,guest,done,moduleId:s.module_id,mode:s.mode,serverNow,startedAt:s.started_at,deadline:s.deadline,timeLimitMs,total:p.items.length,answered,timedOut:!!p.timedOut,
  ...(lightweight?{compact:true}:{}),
  ...(p.adaptive?{adaptive:{...p.adaptive,nextLabel:DIFFICULTY_LABELS[p.adaptive.target]}}:{}),
  leaderboard:{status,eligible:done&&status==='eligible',questionCount:p.fullChallenge?FULL_CHALLENGE_QUESTION_COUNT:rankingCount(p.items.length),timeLimitMinutes:p.fullChallenge?null:LEADERBOARD_TIME_MINUTES},elapsedMs,
  items:p.items.map((q,i)=>{
   const selected=p.answers[i],reveal=done||selected!==undefined&&s.mode==='learn';
   return {
    ...(!lightweight?{topic:q.topic,prompt:q.prompt,difficulty:difficultyOf(q),difficultyLabel:DIFFICULTY_LABELS[difficultyOf(q)],choices:q.options.map(x=>q.choices[x]),hint:s.mode==='learn'?q.hint:undefined,
      ...(s.mode==='learn'?{coachClue:q.nudge,...(q.math?{math:true}:{})}:{}),
      ...((s.mode==='learn'||done)&&q.learning?{learning:q.learning}:{}),sourceLabel:q.sourceLabel,sourceUrl:q.sourceUrl,graphic:q.graphic,visual:q.visual}:{}),
    id:q.id,...(!lightweight&&s.module_id==='sample'?{moduleId:courseForQuestion(q.id)}:{}),hintRevealed:s.mode==='learn'&&p.hints.includes(String(i)),
    ...(p.aiClues?.[q.id]?{aiAssisted:true}:{}),
    ...(p.coachClues?.[q.id]?{coachUsed:true}:{}),
    ...(s.mode==='learn'&&p.nudges?.[q.id]?{nudge:p.nudges[q.id]}:{}),
    selected:selected===undefined?null:q.options.indexOf(selected),
    ...(reveal?{correct:q.options.indexOf(q.answer),explanation:q.explanation}:{})
   };
  }),...(done?{score:p.items.reduce((sum,q,i)=>sum+Number(p.answers[i]===q.answer),0)}:{})};
}
export async function answerAdaptively(s:any,index:number,choice:number,questionId:string,retries=0):Promise<any>{
 const p=s.data as Payload,item=p.items[index];
 if(!item||item.id!==questionId)throw new HttpError(409,'This question changed in another tab. Resume the session to continue.');
 if(s.completed_at||p.answers[index]!==undefined)return s;
 if(index!==Object.keys(p.answers).length)throw new HttpError(409,'Answer the current question before moving ahead.');
 if(s.deadline&&Date.now()>=s.deadline)return expire(s);
 const selected=item.options[choice],adaptive=advanceAdaptive(p.adaptive!,item,selected===item.answer);
 const next:Payload={...p,answers:{...p.answers,[index]:selected},adaptive,items:arrangeNext(p.items,index+1,adaptive.target,adaptive.lastCorrect?undefined:item.sectionId)};
 const result=await run('UPDATE quiz_sessions SET payload=? WHERE id=? AND completed_at IS NULL AND payload=?',JSON.stringify(next),s.id,s.payload);
 const latest=await loadSession(s.id,s.user_id,s.guest_id);
 if(result.meta.changes||latest.completed_at||latest.data.answers[index]!==undefined)return latest;
 if(retries>=3)throw new HttpError(409,'Another tab is saving. Please retry.');
 return answerAdaptively(latest,index,choice,questionId,retries+1);
}
export async function finish(s:any,timedOut=false,retries=0):Promise<any>{
 if(s.started_at<(await progressEpoch()).at)throw new HttpError(410,'This session is unavailable. Start a new quiz.');
 if(s.data.abandoned)throw new HttpError(410,'This session was quit.');
 if(s.completed_at)return s;const observedAt=Date.now();timedOut=timedOut||!!s.deadline&&observedAt>=s.deadline;s.completed_at=timedOut&&s.deadline?Math.min(observedAt,s.deadline):observedAt;s.data.timedOut=timedOut;
 const p=s.data as Payload,correct=p.items.reduce((n,q,i)=>n+Number(p.answers[i]===q.answer),0),elapsed=Math.max(1,s.completed_at-s.started_at);
 const statements=[db().prepare('UPDATE quiz_sessions SET payload=?,completed_at=? WHERE id=? AND completed_at IS NULL AND payload=?').bind(JSON.stringify(p),s.completed_at,s.id,s.payload)];
 const eligible=leaderboardStatus({total:p.items.length,answered:Object.keys(p.answers).length,mode:s.mode,guest:!!s.guest_id,timedOut,registeredCourse:COURSES.some(c=>c.id===s.module_id),timeLimitMs:s.deadline===null?null:s.deadline-s.started_at,elapsedMs:elapsed,fullChallenge:p.fullChallenge})==='eligible';
 if(s.user_id)statements.push(db().prepare("INSERT OR IGNORE INTO attempts(id,user_id,module_id,mode,correct,total,elapsed_ms,completed_at,eligible) SELECT ?,?,?,?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM quiz_sessions WHERE id=? AND completed_at=? AND json_extract(payload,'$.abandoned') IS NULL)").bind(s.id,s.user_id,s.module_id,s.mode,correct,p.items.length,elapsed,s.completed_at,Number(eligible),s.id,s.completed_at));
 const result=await db().batch(statements);
 if(!result[0].meta.changes){const latest=await one('SELECT * FROM quiz_sessions WHERE id=?',s.id);latest.data=JSON.parse(latest.payload);if(latest.data.abandoned)throw new HttpError(410,'This session was quit.');if(latest.completed_at)return latest;if(retries>=3)throw new HttpError(409,'Another tab is saving. Please retry.');return finish(latest,timedOut,retries+1);}return s;
}
export async function expire(s:any){if(s.deadline&&Date.now()>=s.deadline&&!s.completed_at)return finish(s,true);return s;}
export async function createSession(userId:string|null,guestId:string|null,input:any){
 const epoch=await progressEpoch();
 let questions:Question[],recent:boolean[]=[],moduleId=input.moduleId,mode=input.mode==='exam'?'exam':'learn';
 if(!userId){
  if(!guestId)throw new HttpError(401,'Choose guest mode first.');
  const old=await one('SELECT * FROM quiz_sessions WHERE guest_id=? AND started_at>=? ORDER BY started_at DESC LIMIT 1',guestId,epoch.at);
  if(old){old.data=JSON.parse(old.payload);return old;}
  const sampleOrder=shuffled(COURSES).slice(0,10);
  questions=shuffled(sampleOrder.flatMap((c,i)=>pickQuestions(c.id,Math.floor(10/sampleOrder.length)+(i<10%sampleOrder.length?1:0))));
  moduleId='sample';mode='learn';
 }else{
  if(!await one('SELECT user_id FROM profiles WHERE user_id=?',userId))throw new HttpError(409,'Create your profile first.');
  const count=Number(input.count);if(!Number.isInteger(count)||count<1||count>100)throw new HttpError(400,'Question count must be 1–100.');
  const course=COURSES.find(c=>c.id===moduleId);if(!course)throw new HttpError(400,'Choose a course.');
  if(count>course.bank.length)throw new HttpError(400,`Choose up to ${Math.min(100,course.bank.length)} questions for this unit.`);
  const seen=await query('SELECT payload FROM quiz_sessions WHERE user_id=? AND module_id=? AND started_at>=? AND json_extract(payload,\'$.abandoned\') IS NULL ORDER BY started_at DESC LIMIT 5',userId,moduleId,epoch.at);
  questions=pickQuestions(moduleId,count,seen.flatMap(s=>JSON.parse(s.payload).items.map((q:Question)=>q.id)));
  if(input.reviewSessionId!==undefined){
   if(typeof input.reviewSessionId!=='string')throw new HttpError(400,'Choose a completed session to practice.');
   const prior=await loadSession(input.reviewSessionId,userId,null);
   if(!prior.completed_at||prior.module_id!==moduleId)throw new HttpError(400,'Choose a completed session from this unit.');
   const reviewed=prior.data.items.map((q:Item,i:number)=>({...q,correct:q.answer,selected:prior.data.answers[i]??null,hintRevealed:prior.data.hints.includes(String(i)),nudge:prior.data.nudges?.[q.id],coachUsed:!!prior.data.coachClues?.[q.id],aiAssisted:!!prior.data.aiClues?.[q.id]})),candidates=reviewCandidates(course.bank,reviewed);
   if(!candidates.length)throw new HttpError(400,'Start a regular session to practice this unit.');
   questions=pickCoreQuestions(candidates,Math.min(10,count,candidates.length),reviewed.map((q:any)=>q.id));
   mode='learn';input={...input,timed:false,adaptive:true};
  }
  recent=seen.flatMap(s=>{const p=JSON.parse(s.payload) as Payload;return Object.keys(p.answers).map(Number).sort((a,b)=>b-a).map(i=>p.answers[i]===p.items[i]?.answer);}).slice(0,30);
 }
 const ranked=!!userId&&questions.length===LEADERBOARD_QUESTION_COUNT;
 const fullChallenge=!!userId&&questions.length===FULL_CHALLENGE_QUESTION_COUNT;
 const minutes=ranked?LEADERBOARD_TIME_MINUTES:Number(input.minutes);
 if(userId&&!ranked&&!fullChallenge&&input.timed&&(!Number.isInteger(minutes)||minutes<1||minutes>180))throw new HttpError(400,'Time limit must be 1–180 minutes.');
 const now=Date.now(),id=crypto.randomUUID(),deadline=ranked?now+LEADERBOARD_TIME_MS:userId&&!fullChallenge&&input.timed?now+minutes*60000:null;
 const adaptive=userId&&mode==='learn'&&input.adaptive===true?initialAdaptive(recent):undefined;
 const data:Payload={items:questions.map(q=>({...q,options:shuffled([0,1,2,3])})),answers:{},hints:[],nudges:{},...(fullChallenge?{fullChallenge:true}:{}),...(adaptive?{adaptive}:{})};
 if(adaptive)data.items=arrangeNext(data.items,0,adaptive.target);
 await run('INSERT INTO quiz_sessions(id,user_id,guest_id,module_id,mode,payload,started_at,deadline) VALUES(?,?,?,?,?,?,?,?)',id,userId,guestId,moduleId,mode,JSON.stringify(data),now,deadline);
 return {id,user_id:userId,guest_id:guestId,module_id:moduleId,mode,data,started_at:now,deadline,completed_at:null};
}
export async function accountData(userId:string){
 const epoch=await progressEpoch();
 const [profile,attempts,bookmarks,active,stats]=await Promise.all([one('SELECT name,avatar,photo_key FROM profiles WHERE user_id=?',userId),query(`SELECT a.id,a.module_id AS moduleId,a.mode,a.correct,a.total,a.elapsed_ms AS elapsedMs,a.completed_at AS completedAt,CASE WHEN ${QUALIFYING_ATTEMPT_SQL} THEN 1 ELSE 0 END AS eligible FROM attempts a JOIN quiz_sessions s ON s.id=a.id WHERE a.user_id=? AND s.started_at>=? ORDER BY a.completed_at DESC LIMIT 100`,userId,epoch.at),query('SELECT question_id AS id,module_id AS moduleId,snapshot,created_at AS createdAt FROM bookmarks WHERE user_id=? ORDER BY created_at DESC',userId),one('SELECT id,module_id AS moduleId,completed_at AS completedAt FROM quiz_sessions WHERE user_id=? AND started_at>=? ORDER BY started_at DESC,id DESC LIMIT 1',userId,epoch.at),query('SELECT a.module_id AS moduleId,COUNT(*) AS attempts,SUM(a.correct) AS correct,SUM(a.total) AS total,AVG(100.0*a.correct/a.total) AS avg FROM attempts a JOIN quiz_sessions s ON s.id=a.id WHERE a.user_id=? AND s.started_at>=? GROUP BY a.module_id',userId,epoch.at)]);
 return {profile:profile?{name:profile.name,avatar:profile.avatar,photoUrl:profilePhotoUrl(profile.photo_key)}:null,attempts,stats,bookmarks:bookmarks.map(b=>({...b,question:findQuestion(b.moduleId,b.id)||JSON.parse(b.snapshot),snapshot:undefined})),active:active&&!active.completedAt?{id:active.id,moduleId:active.moduleId}:null};
}
export async function getLeaderboard(moduleId:string,userId:string,questionCount:BoardCount=LEADERBOARD_QUESTION_COUNT){
 const epoch=await progressEpoch();
 const course=COURSES.find(c=>c.id===moduleId);
 if(!course||questionCount>course.bank.length)throw new HttpError(400,'This challenge is unavailable for this unit.');
 const timeTie=questionCount===LEADERBOARD_QUESTION_COUNT?'elapsed_ms ASC,':'';
 const ranked=`WITH best_attempts AS (
  SELECT a.*,p.name,p.avatar,p.photo_key,ROW_NUMBER() OVER(PARTITION BY a.user_id ORDER BY a.correct DESC,${timeTie}a.completed_at ASC,a.id ASC) AS best
  FROM attempts a JOIN profiles p ON p.user_id=a.user_id JOIN quiz_sessions s ON s.id=a.id
  WHERE a.module_id=? AND a.total=? AND s.started_at>=? AND ${QUALIFYING_ATTEMPT_SQL}
 ), board AS (
  SELECT *,ROW_NUMBER() OVER(ORDER BY correct DESC,${timeTie}completed_at ASC,id ASC) AS rank,COUNT(*) OVER() AS totalEntries FROM best_attempts WHERE best=1
 )`;
 const columns='rank,module_id AS moduleId,name,avatar,photo_key AS photoKey,mode,correct,total,elapsed_ms AS elapsedMs,completed_at AS completedAt,CASE WHEN user_id=? THEN 1 ELSE 0 END AS isYou';
 const [rows,myEntry]=await Promise.all([query(`${ranked} SELECT ${columns},totalEntries FROM board ORDER BY rank LIMIT 100`,moduleId,questionCount,epoch.at,userId),one(`${ranked} SELECT ${columns},totalEntries FROM board WHERE user_id=?`,moduleId,questionCount,epoch.at,userId,userId)]);
 return {moduleId,questionCount,timeLimitMinutes:questionCount===LEADERBOARD_QUESTION_COUNT?LEADERBOARD_TIME_MINUTES:null,totalEntries:rows[0]?.totalEntries||0,rows:rows.map(({totalEntries,photoKey,...row})=>({...row,photoUrl:profilePhotoUrl(photoKey)})),myEntry:myEntry?(({totalEntries,photoKey,...row})=>({...row,photoUrl:profilePhotoUrl(photoKey)}))(myEntry):null};
}
