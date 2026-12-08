import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {DatabaseSync} from 'node:sqlite';
// This helper is deliberately restricted to the checkout's local D1 state.
const dir='.wrangler/state/v3/d1/miniflare-D1DatabaseObject';
const file=fs.readdirSync(dir).find(f=>f.endsWith('.sqlite')&&f!=='metadata.sqlite');assert.ok(file);
const db=new DatabaseSync(path.resolve(dir,file));db.exec('PRAGMA busy_timeout=10000');
const id=fs.readFileSync('lib/progress-reset.ts','utf8').match(/DASHBOARD_RESET_ID='([^']+)'/)[1],tables=['attempts','bookmarks','quiz_sessions','progress_archives','ai_study_requests'];
const count=t=>db.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get().n;
if(process.argv.includes('--empty')){for(const t of tables)db.prepare(`DELETE FROM ${t}`).run();db.close();console.log('Emptied local-only QA study records.');process.exit(0);}
if(process.argv.includes('--prepare')){
 assert.ok(!db.prepare('SELECT id FROM progress_resets WHERE id=?').get(id),'Prepare before first v11 API request.');
 const at=Date.now()-60000,q=JSON.parse(fs.readFileSync('data/unit1.json','utf8'))[0],payload=JSON.stringify({items:[{...q,options:[0,1,2,3]}],answers:{0:q.answer},hints:[]});
 db.prepare('INSERT OR IGNORE INTO profiles(user_id,name,avatar,created_at) VALUES(?,?,?,?)').run('cleanup-fixture','Local QA',2,at);
 db.prepare('INSERT OR IGNORE INTO quiz_sessions VALUES(?,?,?,?,?,?,?,?,?)').run('cleanup-fixture-session','cleanup-fixture',null,'unit1','learn',payload,at,null,at+1000);
 db.prepare('INSERT OR IGNORE INTO attempts VALUES(?,?,?,?,?,?,?,?,?)').run('cleanup-fixture-session','cleanup-fixture','unit1','learn',1,1,1000,at+1000,0);
 db.prepare('INSERT OR IGNORE INTO bookmarks VALUES(?,?,?,?,?)').run('cleanup-fixture',q.id,'unit1',JSON.stringify(q),at);
 db.prepare('INSERT OR IGNORE INTO progress_archives VALUES(?,?,?,?,?,?)').run('old-build','session','cleanup-fixture-session','cleanup-fixture','{"fixture":true}',at);
 db.prepare('INSERT OR IGNORE INTO ai_study_requests(id,user_id,session_id,created_at,state) VALUES(?,?,?,?,?)').run('cleanup-fixture-ai','cleanup-fixture','cleanup-fixture-session',at,'done');
 assert.ok(tables.every(t=>count(t)>0));db.close();console.log('Prepared local multi-account data and an old archive; no recovery copy created.');process.exit(0);
}
const base='http://127.0.0.1:5173';
const boots=await Promise.all(Array.from({length:4},()=>fetch(base+'/api/bootstrap').then(r=>r.json())));
assert.ok(boots.every(b=>b.progressEpoch?.id===id&&!('recoveryReady' in b.progressEpoch)));
for(const t of tables)assert.equal(count(t),0,`${t} cleared for all owners`);
const marker=db.prepare('SELECT * FROM progress_resets').all();assert.equal(marker.filter(row=>row.id===id).length,1);
const login=await fetch(base+'/signin-with-chatgpt?return_to=/',{redirect:'manual'}),cookie=login.headers.getSetCookie().map(s=>s.split(';')[0]).join('; ');
async function api(route,body,status=200){const r=await fetch(base+'/api/'+route,{method:body?'POST':'GET',headers:{Cookie:cookie,Origin:base,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});assert.equal(r.status,status);return r.json();}
const boot=await api('bootstrap');assert.ok(boot.profile);assert.deepEqual(boot.attempts,[]);assert.deepEqual(boot.stats,[]);assert.deepEqual(boot.bookmarks,[]);assert.equal(boot.active,null);
for(const unit of ['unit1','unit2','unit3a']){const b=await api('leaderboard?unit='+unit);assert.deepEqual(b.rows,[]);assert.equal(b.myEntry,null);}
const missing=await api('sessions/cleanup-fixture-session',undefined,404);assert.doesNotMatch(missing.error,/reset|cleared|archiv/i);
let s=await api('sessions',{moduleId:'unit1',count:1,mode:'learn'});await api('sessions/'+s.id+'/answer',{index:0,choice:0});await api('sessions/'+s.id+'/finish',{});
await api('bookmarks',{moduleId:'unit1',questionId:'1-core-001'});
const after=await api('bootstrap');assert.equal(after.attempts.length,1);assert.equal(after.bookmarks.length,1);assert.equal(after.progressEpoch.at,boot.progressEpoch.at);assert.equal(count('progress_archives'),0);assert.equal(count('quiz_sessions'),1);
const hub=fs.readFileSync('app/hub.tsx','utf8');assert.doesNotMatch(hub,/resetNotice|A fresh start for your studies|were reset|unit3a-legacy-note|recoveryReady/);
db.close();console.log('PASS: one atomic global clear removes scores, sessions, bookmarks, and prior archives; all boards and dashboard fields empty; no reset notices; new work persists and the clear never repeats.');
