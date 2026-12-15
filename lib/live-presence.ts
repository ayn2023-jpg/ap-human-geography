import {HttpError,one,query,run} from './quiz-service';
import {COURSES} from './courses';
import {progressEpoch} from './progress-reset';
import {QUALIFYING_ATTEMPT_SQL} from './leaderboard-rules';

const windowMs=180_000;
const pageSize=20;
let schemaReady=false;
async function ensurePresence(){
 if(schemaReady)return;
 await run('CREATE TABLE IF NOT EXISTS live_presence (visitor_id TEXT PRIMARY KEY, user_id TEXT, listed INTEGER NOT NULL, seen_at INTEGER NOT NULL)');
 await run('CREATE INDEX IF NOT EXISTS live_presence_seen_at ON live_presence(seen_at)');
 await run('CREATE TABLE IF NOT EXISTS presence_directory (user_id TEXT PRIMARY KEY, public_id TEXT NOT NULL UNIQUE, seen_at INTEGER)');
 await run('CREATE INDEX IF NOT EXISTS presence_directory_seen_at ON presence_directory(seen_at)');
 await run('CREATE TABLE IF NOT EXISTS profile_sharing (user_id TEXT PRIMARY KEY, ranked INTEGER NOT NULL, activity INTEGER NOT NULL, history INTEGER NOT NULL, last_seen INTEGER NOT NULL, contact_email TEXT)');
 schemaReady=true;
}
export async function updatePresence(visitor:string,userId:string|null){
 await ensurePresence();
 const now=Date.now(),cutoff=now-windowMs;
 if(crypto.getRandomValues(new Uint32Array(1))[0]%16===0)await run('DELETE FROM live_presence WHERE seen_at<?',cutoff);
 await run('INSERT INTO live_presence(visitor_id,user_id,listed,seen_at) VALUES(?,?,?,?) ON CONFLICT(visitor_id) DO UPDATE SET seen_at=MAX(live_presence.seen_at,excluded.seen_at)',visitor,userId,userId?1:0,now);
 if(userId)await run(
  'INSERT INTO presence_directory(user_id,public_id,seen_at) SELECT user_id,lower(hex(randomblob(16))),? FROM profiles WHERE user_id=? ON CONFLICT(user_id) DO UPDATE SET seen_at=MAX(COALESCE(presence_directory.seen_at,0),excluded.seen_at)',
  now,userId
 );
 const count=await one('SELECT COUNT(*) AS total FROM live_presence WHERE seen_at>=?',cutoff);
 return {count:count?.total??0};
}
function status(seenAt:number|null,now:number){
 if(seenAt===null)return {online:false,lastSeen:'No recorded visit'};
 const elapsed=Math.max(0,now-seenAt);
 if(elapsed<=windowMs)return {online:true,lastSeen:'Online now'};
 if(elapsed<3_600_000)return {online:false,lastSeen:'Seen within the last hour'};
 if(elapsed<86_400_000)return {online:false,lastSeen:'Seen within the last day'};
 const days=Math.floor(elapsed/86_400_000);
 return {online:false,lastSeen:days>=30?'Seen over a month ago':`Seen ${days} day${days===1?'':'s'} ago`};
}
export async function getDirectory(onlineOnly:boolean,page:number){
 await ensurePresence();
 const now=Date.now(),cutoff=now-windowMs;
 if(!onlineOnly)await run('INSERT OR IGNORE INTO presence_directory(user_id,public_id,seen_at) SELECT p.user_id,lower(hex(randomblob(16))),l.seen_at FROM profiles p LEFT JOIN presence_directory d ON d.user_id=p.user_id LEFT JOIN live_presence l ON l.visitor_id=\'account:\'||p.user_id WHERE d.user_id IS NULL');
 const rows=await query(`SELECT d.public_id AS id,p.name,p.avatar,d.seen_at AS seenAt,COALESCE(v.last_seen,1) AS showSeen FROM presence_directory d JOIN profiles p ON p.user_id=d.user_id LEFT JOIN profile_sharing v ON v.user_id=p.user_id
  ${onlineOnly?'WHERE d.seen_at>=?':''} ORDER BY ${onlineOnly?'':'CASE WHEN d.seen_at>=? THEN 0 ELSE 1 END,'} p.name COLLATE NOCASE,d.public_id LIMIT ? OFFSET ?`,
  cutoff,pageSize+1,page*pageSize);
 return {people:rows.slice(0,pageSize).map(row=>({id:row.id,name:row.name,avatar:row.avatar,...visibleStatus(row.seenAt,now,!!row.showSeen)})),hasMore:rows.length>pageSize};
}
function visibleStatus(seenAt:number|null,now:number,showSeen:boolean){
 const value=status(seenAt,now);
 return {...value,lastSeen:showSeen||value.online?value.lastSeen:'Last visit hidden'};
}

const defaults={ranked:true,activity:false,history:false,lastSeen:true,email:false};
export type ProfileSharing=typeof defaults;
export async function getProfileSharing(userId:string):Promise<ProfileSharing>{
 await ensurePresence();
 const row=await one('SELECT ranked,activity,history,last_seen,contact_email FROM profile_sharing WHERE user_id=?',userId);
 return row?{ranked:!!row.ranked,activity:!!row.activity,history:!!row.history,lastSeen:!!row.last_seen,email:!!row.contact_email}:defaults;
}
export async function saveProfileSharing(userId:string,verifiedEmail:string,input:unknown){
 if(!input||typeof input!=='object'||!Object.keys(defaults).every(key=>typeof (input as Record<string,unknown>)[key]==='boolean'))
  throw new HttpError(400,'Choose a visibility setting for each item.');
 const prefs=input as ProfileSharing;
 await ensurePresence();
 await run(
  'INSERT INTO profile_sharing(user_id,ranked,activity,history,last_seen,contact_email) VALUES(?,?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET ranked=excluded.ranked,activity=excluded.activity,history=excluded.history,last_seen=excluded.last_seen,contact_email=excluded.contact_email',
  userId,Number(prefs.ranked),Number(prefs.activity),Number(prefs.history),Number(prefs.lastSeen),prefs.email?verifiedEmail:null
 );
 return getProfileSharing(userId);
}

export async function getPublicProfile(id:string,viewerId?:string|null){
 if(!/^[a-f0-9]{32}$/.test(id))throw new HttpError(404,'Profile not found.');
 await ensurePresence();
 const row=await one('SELECT p.user_id AS userId,p.name,p.avatar,d.seen_at AS seenAt,v.ranked,v.activity,v.history,v.last_seen AS showSeen,v.contact_email AS contactEmail FROM presence_directory d JOIN profiles p ON p.user_id=d.user_id LEFT JOIN profile_sharing v ON v.user_id=p.user_id WHERE d.public_id=?',id);
 if(!row)throw new HttpError(404,'Profile not found.');
 const epoch=await progressEpoch();
 const rankedVisible=row.ranked!==0,activityVisible=!!row.activity,historyVisible=!!row.history;
 const [scores,summary,recent]=await Promise.all([
  rankedVisible?query(`SELECT a.module_id AS unit,a.total,MAX(a.correct) AS best,COUNT(*) AS attempts
   FROM attempts a JOIN quiz_sessions s ON s.id=a.id
   WHERE a.user_id=? AND s.started_at>=? AND ${QUALIFYING_ATTEMPT_SQL}
   GROUP BY a.module_id,a.total ORDER BY a.module_id,a.total`,row.userId,epoch.at):null,
  activityVisible?query(`SELECT a.module_id AS unit,COUNT(*) AS attempts,SUM(a.correct) AS correct,SUM(a.total) AS total
   FROM attempts a JOIN quiz_sessions s ON s.id=a.id
   WHERE a.user_id=? AND s.started_at>=?
   GROUP BY a.module_id`,row.userId,epoch.at):null,
  historyVisible?query(`SELECT a.module_id AS unit,a.mode,a.correct,a.total
   FROM attempts a JOIN quiz_sessions s ON s.id=a.id
   WHERE a.user_id=? AND s.started_at>=? ORDER BY a.completed_at DESC,a.id DESC LIMIT 10`,row.userId,epoch.at):null
 ]);
 function courseRows<T>(rows:any[]|null,project:(item:any,course:(typeof COURSES)[number])=>T){
  return rows?.flatMap(item=>{const course=COURSES.find(c=>c.id===item.unit);return course?[project(item,course)]:[];})??null;
 }
 return {
  name:row.name,avatar:row.avatar,...visibleStatus(row.seenAt,Date.now(),row.showSeen!==0),
  email:viewerId?row.contactEmail??null:null,
  stats:courseRows(scores,(score,course)=>({unit:course.code,title:course.title,best:score.best,total:score.total,attempts:score.attempts})),
  activity:courseRows(summary,(item,course)=>({unit:course.code,title:course.title,attempts:item.attempts,correct:item.correct,total:item.total})),
  recent:courseRows(recent,(item,course)=>({unit:course.code,title:course.title,mode:item.mode,correct:item.correct,total:item.total}))
 };
}
