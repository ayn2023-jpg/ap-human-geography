import {one,query,run} from './quiz-service';

const windowMs=90_000;
let ready:Promise<unknown>|undefined;
function ensurePresence(){
 return ready??=(async()=>{
  await run('CREATE TABLE IF NOT EXISTS live_presence (visitor_id TEXT PRIMARY KEY, user_id TEXT, listed INTEGER NOT NULL, seen_at INTEGER NOT NULL)');
  await run('CREATE INDEX IF NOT EXISTS live_presence_seen_at ON live_presence(seen_at)');
 })().catch(error=>{ready=undefined;throw error;});
}
export async function updatePresence(visitor:string,userId:string|null,listed:boolean,includeNames:boolean){
 await ensurePresence();
 const now=Date.now(),cutoff=now-windowMs;
 // Clean expired visits while keeping the hot path to one upsert and one count.
 if(crypto.getRandomValues(new Uint32Array(1))[0]%16===0)await run('DELETE FROM live_presence WHERE seen_at<?',cutoff);
 await run('INSERT INTO live_presence(visitor_id,user_id,listed,seen_at) VALUES(?,?,?,?) ON CONFLICT(visitor_id) DO UPDATE SET user_id=excluded.user_id, listed=excluded.listed, seen_at=excluded.seen_at',visitor,userId,userId&&listed?1:0,now);
 const [count,people]=await Promise.all([
  one('SELECT COUNT(*) AS total FROM live_presence WHERE seen_at>=?',cutoff),
  userId&&includeNames?query('SELECT p.name FROM live_presence l JOIN profiles p ON p.user_id=l.user_id WHERE l.listed=1 AND l.seen_at>=? ORDER BY l.seen_at DESC LIMIT 30',cutoff):[]
 ]);
 return {count:count?.total??0,names:people.map(row=>row.name)};
}
