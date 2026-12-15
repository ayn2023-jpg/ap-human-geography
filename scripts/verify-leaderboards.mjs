import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import {DatabaseSync} from 'node:sqlite';
import {execFileSync} from 'node:child_process';
const rules={};vm.runInNewContext(ts.transpileModule(fs.readFileSync('lib/leaderboard-rules.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,{exports:rules});
for(const mode of ['learn','exam'])for(const total of [10,25,49,50,51,100])for(const answered of [0,total-1,total])for(const timeLimitMs of [null,59*60000,60*60000,61*60000]){
 const input={mode,total,answered,guest:false,timedOut:false,registeredCourse:true,timeLimitMs,elapsedMs:1000};assert.equal(rules.leaderboardStatus(input)==='eligible',total===50&&answered===50&&timeLimitMs===3600000);
 if(total===50&&answered===50&&timeLimitMs===3600000){assert.notEqual(rules.leaderboardStatus({...input,guest:true}),'eligible');assert.notEqual(rules.leaderboardStatus({...input,timedOut:true}),'eligible');assert.notEqual(rules.leaderboardStatus({...input,registeredCourse:false}),'eligible');assert.equal(rules.leaderboardStatus({...input,elapsedMs:3600000}),'expired');}
}
for(const mode of ['learn','exam']){
 const full={mode,total:100,answered:100,guest:false,timedOut:false,registeredCourse:true,timeLimitMs:null,elapsedMs:48*3600000,fullChallenge:true};
 assert.equal(rules.leaderboardStatus(full),'eligible','A full quiz can take more than an hour');
 for(const change of [{answered:99},{fullChallenge:false},{timeLimitMs:3600000},{guest:true},{timedOut:true},{registeredCourse:false}])assert.notEqual(rules.leaderboardStatus({...full,...change}),'eligible');
}
const sql=new DatabaseSync(':memory:');
sql.exec('CREATE TABLE attempts(id TEXT,mode TEXT,total INTEGER,user_id TEXT,elapsed_ms INTEGER); CREATE TABLE quiz_sessions(id TEXT,user_id TEXT,guest_id TEXT,started_at INTEGER,completed_at INTEGER,deadline INTEGER,payload TEXT);');
for(const [id,total,fullChallenge,deadline,answers,elapsed] of [
 ['timed-50',50,false,3600000,50,10000],
 ['full-100',100,true,null,100,7200000],
 ['legacy-100',100,false,null,100,10000],
 ['timed-100',100,true,3600000,100,10000],
 ['partial-100',100,true,null,99,10000],
 ['expired-50',50,false,3600000,50,3600000],
]){
 sql.prepare('INSERT INTO attempts VALUES (?,?,?,?,?)').run(id,'learn',total,'student',elapsed);
 sql.prepare('INSERT INTO quiz_sessions VALUES (?,?,?,?,?,?,?)').run(id,'student',null,0,elapsed,deadline,JSON.stringify({fullChallenge,items:Array(total).fill({}),answers:Object.fromEntries(Array.from({length:answers},(_,i)=>[i,0]))}));
}
const qualifying=sql.prepare('SELECT a.id FROM attempts a JOIN quiz_sessions s ON s.id=a.id WHERE '+rules.QUALIFYING_ATTEMPT_SQL+' ORDER BY a.id').all();
assert.deepEqual(qualifying.map(row=>row.id),['full-100','timed-50']);
console.log('PASS: 50-question timed and 100-question untimed eligibility, both modes, and matching SQL history rules.');
if(!process.argv.includes('--api'))process.exit(0);
const base='http://127.0.0.1:5173';const login=await fetch(base+'/signin-with-chatgpt?return_to=/',{redirect:'manual'}),cookie=login.headers.getSetCookie().map(x=>x.split(';')[0]).join('; ');
async function call(path,body,{signed=true,status=200}={}){const r=await fetch(base+'/api/'+path,{method:body?'POST':'GET',headers:{...(signed?{Cookie:cookie}:{}),Origin:base,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});const d=await r.json();assert.equal(r.status,status,JSON.stringify(d));return d;}
await call('profile',{name:'Atlas Preview',avatar:1});
for(const path of ['leaderboard','leaderboard?unit=all','leaderboard?unit=unit4&count=100'])await call(path,undefined,{status:400});
await call('leaderboard?unit=unit3a',undefined,{signed:false,status:401});
const originals=Object.fromEntries(['unit3a','unit2'].map(id=>[id,JSON.parse(fs.readFileSync('data/'+id+'.json','utf8'))]));
async function completed(unit,mode,correctCount,{hint=false}={}){
 const s=await call('sessions',{moduleId:unit,count:50,mode,timed:false,minutes:17});assert.equal(s.total,50);assert.equal(s.leaderboard.eligible,false);assert.equal(s.deadline-s.startedAt,3600000);assert.equal(s.timeLimitMs,3600000);assert.equal(s.leaderboard.timeLimitMinutes,60);assert.equal((await call('sessions/'+s.id)).deadline,s.deadline,'Refresh cannot reset the timer');
 if(hint)await call('sessions/'+s.id+'/hint',{index:0});
 for(let i=0;i<50;i++){
  const q=s.items[i],source=originals[unit].find(x=>x.id===q.id),correct=q.choices.indexOf(source.choices[source.answer]);
  const choice=i<correctCount?correct:(correct+1)%4;
  const submitted=await call(`sessions/${s.id}/answer`,{index:i,choice});assert.equal(submitted.done,i===49,'The 50th answer finishes automatically');
 }
 const result=await call(`sessions/${s.id}/finish`,{});assert.equal(result.score,correctCount);assert.equal(result.leaderboard.eligible,true);return result;
}
const study=await completed('unit3a','learn',45,{hint:true});
// A previously saved Study result has eligible=0 under the old policy. Reading
// its board must still include it, without destructive production backfills.
assert.match(study.id,/^[a-f0-9-]{36}$/);execFileSync(process.execPath,['--import','./scripts/sites-env.mjs','./node_modules/wrangler/bin/wrangler.js','d1','execute','DB','--local','--config','dist/server/wrangler.json','--persist-to','.wrangler/state','--command',`UPDATE attempts SET eligible=0 WHERE id='${study.id}'`],{stdio:'pipe'});
let a=await call('leaderboard?unit=unit3a');assert.ok(a.myEntry);assert.equal(a.myEntry.total,50);assert.ok(a.myEntry.correct>=45);if(a.myEntry.correct===45)assert.equal(a.myEntry.mode,'learn');const beforeOtherQuiz=a.myEntry.correct;
const other=await completed('unit2','exam',50);let b=await call('leaderboard?unit=unit2');assert.equal(b.myEntry.correct,50);assert.ok(b.rows.every(r=>r.moduleId==='unit2'&&r.total===50));
a=await call('leaderboard?unit=unit3a');assert.equal(a.myEntry.correct,beforeOtherQuiz);assert.ok(a.rows.every(r=>r.moduleId==='unit3a'));
const test=await completed('unit3a','exam',49);a=await call('leaderboard?unit=unit3a');assert.equal(a.myEntry.correct,Math.max(beforeOtherQuiz,49));assert.equal(a.rows.filter(r=>r.isYou).length,1);assert.equal(a.myEntry.rank,1);
assert.ok(a.rows.every(r=>!('email' in r)&&!('user_id' in r)&&!('userId' in r)));assert.ok(a.rows.every((r,i)=>r.rank===i+1));
for(const count of [49,51]){const s=await call('sessions',{moduleId:'unit3a',count,mode:'learn'}),r=await call(`sessions/${s.id}/finish`,{});assert.equal(r.leaderboard.eligible,false);assert.equal(r.leaderboard.status,'count');}
const partial=await call('sessions',{moduleId:'unit2',count:50,mode:'learn'});await call(`sessions/${partial.id}/answer`,{index:0,choice:0});const incomplete=await call(`sessions/${partial.id}/finish`,{});assert.equal(incomplete.leaderboard.eligible,false);assert.equal(incomplete.leaderboard.status,'incomplete');
const s=await call('sessions',{moduleId:'unit2',count:10,mode:'learn'});await call(`sessions/${s.id}/answer`,{index:0,choice:null},{status:400});assert.equal((await call('sessions/'+s.id)).answered,0,'Null must never submit an answer');
const history=await call('bootstrap');assert.equal(history.attempts.find(r=>r.id===study.id).eligible,1,'History uses the current rule too');
b=await call('leaderboard?unit=unit2');assert.equal(b.myEntry.correct,other.score,'A different quiz never changes this quiz’s board');
// Previously completed untimed sessions remain reviewable but do not qualify.
const legacy=await completed('unit3a','exam',50);assert.match(legacy.id,/^[a-f0-9-]{36}$/);
execFileSync(process.execPath,['--import','./scripts/sites-env.mjs','./node_modules/wrangler/bin/wrangler.js','d1','execute','DB','--local','--config','dist/server/wrangler.json','--persist-to','.wrangler/state','--command',`UPDATE quiz_sessions SET deadline=NULL WHERE id='${legacy.id}'`],{stdio:'pipe'});
const old=await call('sessions/'+legacy.id);assert.equal(old.score,50);assert.equal(old.leaderboard.status,'timer');assert.equal(old.leaderboard.eligible,false);assert.equal((await call('bootstrap')).attempts.find(a=>a.id===legacy.id).eligible,0);
assert.equal((await call('leaderboard?unit=unit3a')).myEntry.correct,a.myEntry.correct,'Untimed 100% cannot displace a qualifying result');
for(const minutes of [0,1,59,61,180]){const forced=await call('sessions',{moduleId:'unit3a',count:50,mode:'learn',timed:true,minutes});assert.equal(forced.deadline-forced.startedAt,3600000);await call('sessions/'+forced.id+'/finish',{});}
const custom=await call('sessions',{moduleId:'unit2',count:25,mode:'learn',timed:true,minutes:12});assert.equal(custom.deadline-custom.startedAt,12*60000);await call('sessions/'+custom.id+'/finish',{});
const untimed=await call('sessions',{moduleId:'unit2',count:25,mode:'learn',timed:false});assert.equal(untimed.deadline,null);await call('sessions/'+untimed.id+'/finish',{});
console.log('PASS: server-forced 60 minutes, no timer bypass/reset, automatic 50th-answer completion, both modes and Study hints, separate boards, eligibility/history, legacy-score preservation, and custom practice timing.');
