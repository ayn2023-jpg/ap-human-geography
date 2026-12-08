import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {webcrypto} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';
import ts from 'typescript';
let now=10000000;
class TestDate extends Date {static now(){return now;}}
function load(file,deps={}){const exports={};vm.runInNewContext(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{esModuleInterop:true,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{exports,Date:TestDate,crypto:webcrypto,console,require:name=>{if(name.endsWith('.json'))return JSON.parse(fs.readFileSync(path.resolve(path.dirname(file),name),'utf8'));assert.ok(name in deps,name);return deps[name];}});return exports;}
const review=load('lib/study-review.ts'),coach=load('lib/study-coach.ts',{'./study-review':review}),courses=load('lib/courses.ts'),adaptive=load('lib/adaptive.ts'),rules=load('lib/leaderboard-rules.ts');
const database=new DatabaseSync(':memory:');
for(const file of fs.readdirSync('drizzle').filter(x=>x.endsWith('.sql')).sort())database.exec(fs.readFileSync('drizzle/'+file,'utf8').replaceAll('--> statement-breakpoint',''));
function prepare(sql){let args=[];const statement=database.prepare(sql);const result={bind(...values){args=values;return result;},async all(){return {results:statement.all(...args)};},async run(){return {meta:{changes:Number(statement.run(...args).changes)}};}};return result;}
const db={prepare,async batch(statements){database.exec('BEGIN');try{const results=[];for(const s of statements)results.push(await s.run());database.exec('COMMIT');return results;}catch(e){database.exec('ROLLBACK');throw e;}}};
const service=load('lib/quiz-service.ts',{'cloudflare:workers':{env:{DB:db}},'./profile-images':{profilePhotoUrl:()=>null},'./progress-reset':{progressEpoch:async()=>({id:'test',at:0})},'./adaptive':adaptive,'./courses':courses,'./leaderboard-rules':rules,'./study-coach':coach});
database.prepare('INSERT INTO profiles(user_id,name,avatar,created_at) VALUES(?,?,?,?)').run('student','Preview',0,1);
database.prepare('INSERT INTO profiles(user_id,name,avatar,created_at) VALUES(?,?,?,?)').run('other','Other',0,1);
const older=await service.createSession('student',null,{moduleId:'unit2',count:10,mode:'learn'});now+=10;
const expired=await service.createSession('student',null,{moduleId:'unit3a',count:10,mode:'exam',timed:true,minutes:1});
assert.equal((await service.accountData('student')).active.id,expired.id);
now+=61000;
assert.equal((await service.accountData('student')).active.id,expired.id,'Unopened expiration still offers the results once');
const finished=await service.expire(await service.loadSession(expired.id,'student',null));
assert.equal(service.serialize(finished).timedOut,true);assert.equal(service.serialize(finished).score,0);assert.equal(service.serialize(finished).items.length,10);
assert.equal((await service.accountData('student')).active,null,'Opened expiration clears Resume instead of resurrecting the older session');
await service.expire(await service.loadSession(expired.id,'student',null));assert.equal(database.prepare('SELECT COUNT(*) AS n FROM attempts WHERE id=?').get(expired.id).n,1,'Repeated views do not duplicate results');
assert.equal((await service.loadSession(older.id,'student',null)).completed_at,null,'Older data is preserved');
const practice=await service.createSession('student',null,{moduleId:'unit3a',count:50,mode:'exam',timed:true,minutes:60,reviewSessionId:expired.id});
assert.ok(practice.data.items.length>0&&practice.data.items.length<=10);assert.equal(practice.mode,'learn');assert.equal(practice.deadline,null);assert.ok(practice.data.adaptive);assert.equal(service.serialize(practice).leaderboard.eligible,false);
const allowed=new Set(coach.reviewCandidates(courses.COURSES.find(c=>c.id==='unit3a').bank,service.serialize(finished).items).map(q=>q.id));
assert.ok(practice.data.items.every(q=>allowed.has(q.id)&&!q.math));
await assert.rejects(service.createSession('other',null,{moduleId:'unit3a',count:10,reviewSessionId:expired.id}),e=>e.status===404);
await assert.rejects(service.createSession('student',null,{moduleId:'unit2',count:10,reviewSessionId:expired.id}),e=>e.status===400);
await assert.rejects(service.createSession('student',null,{moduleId:'unit3a',count:10,reviewSessionId:practice.id}),e=>e.status===400);
for(const c of courses.COURSES)for(const q of c.bank){
 const session={mode:'learn',user_id:'student',guest_id:null,completed_at:null,data:{items:[q],answers:{},hints:[]}};
 for(const kind of ['clue','step']){const reply=coach.sessionCoach(session,{kind,index:0,questionId:q.id});assert.ok(reply.text.length>15);assert.equal(reply.check,'');const answer=q.choices[q.answer].toLowerCase();assert.ok(answer.length>2?!reply.text.toLowerCase().includes(answer):!new RegExp('(?:answer|option|choice|row|population)\\s+'+answer+'\\b','i').test(reply.text),q.id+' clue does not name its answer');}
 assert.throws(()=>coach.sessionCoach(session,{kind:'simplify',index:0,questionId:q.id}));
 assert.throws(()=>coach.sessionCoach({...session,mode:'exam'},{kind:'clue',index:0,questionId:q.id}));
 session.data.answers[0]=q.answer;
 assert.equal(coach.sessionCoach(session,{kind:'compare',index:0,questionId:q.id}).text,q.learning?.mixUp||q.explanation);
 assert.equal(coach.sessionCoach(session,{kind:'simplify',index:0,questionId:q.id}).check,q.learning?.practicePrompt||'');
}
const sample=await service.createSession(null,'guest',{});assert.throws(()=>coach.sessionCoach({...sample,completed_at:now},{kind:'simplify',index:0,questionId:sample.data.items[0].id}));
const beforeQuit=await service.accountData('student');
now+=10;const quitting=await service.createSession('student',null,{moduleId:'unit3a',count:50,mode:'learn',adaptive:true});
await service.answerAdaptively(await service.loadSession(quitting.id,'student',null),0,0,quitting.data.items[0].id);
const stale=await service.loadSession(quitting.id,'student',null);
await assert.rejects(service.quitSession(quitting.id,'other'),e=>e.status===404);
assert.equal((await service.quitSession(quitting.id,'student')).discarded,true);
await assert.rejects(service.loadSession(quitting.id,'student',null),e=>e.status===410);
await assert.rejects(service.finish(stale),e=>e.status===410);
assert.equal(database.prepare('SELECT COUNT(*) AS n FROM attempts WHERE id=?').get(quitting.id).n,0,'Quit/finish race at the same timestamp cannot insert a score');
const afterQuit=await service.accountData('student');
assert.equal(afterQuit.active,null);assert.deepEqual(afterQuit.attempts,beforeQuit.attempts);assert.deepEqual(afterQuit.stats,beforeQuit.stats);assert.deepEqual(afterQuit.bookmarks,beforeQuit.bookmarks);
await assert.rejects(service.quitSession(finished.id,'student'),e=>e.status===409);
now+=10;const expiredQuit=await service.createSession('student',null,{moduleId:'unit2',count:10,mode:'exam',timed:true,minutes:1});now+=61000;
await service.quitSession(expiredQuit.id,'student');assert.equal(database.prepare('SELECT COUNT(*) AS n FROM attempts WHERE id=?').get(expiredQuit.id).n,0,'Discarding unopened expired work must skip grading');
for(const c of courses.COURSES)for(const q of c.bank){assert.ok(q.hint.length>=20&&q.hint.length<160);if(q.choices[q.answer].length>2)assert.ok(!q.hint.toLowerCase().includes(q.choices[q.answer].toLowerCase()));}
const hub=fs.readFileSync('app/hub.tsx','utf8');assert.ok(!hub.includes('QuestionTutor'));assert.ok(!hub.includes('lesson={q.learning}'));assert.ok(hub.includes('Hint</button>'));assert.ok(!hub.includes('Show study hint'));
const test=await service.createSession('student',null,{moduleId:'unit2',count:50,mode:'exam',timed:false});assert.equal(test.deadline-test.started_at,3600000);for(const q of service.serialize(test).items)for(const key of ['coachClue','learning','hint','correct','explanation'])assert.equal(q[key],undefined);
assert.ok(!fs.readFileSync('app/api/[...path]/route.ts','utf8').includes('ai-study-service'),'Paid model service has no route import');
assert.ok(!fs.readFileSync('lib/study-coach.ts','utf8').includes('fetch('),'Coach never makes provider requests');
database.close();
console.log('PASS: real SQLite expiry/resume once, retained results and older records, idempotent attempts, owned focused practice, 300 answer-safe clues and authored explanations, guest/Test boundaries, fixed 50/60, and no paid model route.');
