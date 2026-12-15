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
 const rows=await query(`SELECT d.public_id AS id,p.name,d.seen_at AS seenAt FROM presence_directory d JOIN profiles p ON p.user_id=d.user_id
  ${onlineOnly?'WHERE d.seen_at>=?':''} ORDER BY ${onlineOnly?'':'CASE WHEN d.seen_at>=? THEN 0 ELSE 1 END,'} p.name COLLATE NOCASE,d.public_id LIMIT ? OFFSET ?`,
  cutoff,pageSize+1,page*pageSize);
 return {people:rows.slice(0,pageSize).map(row=>({id:row.id,name:row.name,...status(row.seenAt,now)})),hasMore:rows.length>pageSize};
}
export async function getPublicProfile(id:string){
 if(!/^[a-f0-9]{32}$/.test(id))throw new HttpError(404,'Profile not found.');
 await ensurePresence();
 const row=await one('SELECT p.user_id AS userId,p.name,d.seen_at AS seenAt FROM presence_directory d JOIN profiles p ON p.user_id=d.user_id WHERE d.public_id=?',id);
 if(!row)throw new HttpError(404,'Profile not found.');
 const epoch=await progressEpoch();
 const scores=await query(`SELECT a.module_id AS unit,a.total,MAX(a.correct) AS best,COUNT(*) AS attempts
  FROM attempts a JOIN quiz_sessions s ON s.id=a.id
  WHERE a.user_id=? AND s.started_at>=? AND ${QUALIFYING_ATTEMPT_SQL}
  GROUP BY a.module_id,a.total`,row.userId,epoch.at);
 return {name:row.name,...status(row.seenAt,Date.now()),stats:scores.flatMap(score=>{
  const course=COURSES.find(c=>c.id===score.unit);
  return course?[{unit:course.code,best:score.best,total:score.total,attempts:score.attempts}]:[];
 })};
}
