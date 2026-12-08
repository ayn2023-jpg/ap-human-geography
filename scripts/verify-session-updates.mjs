import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

function load(file, dependencies={}) {
  const exports={};
  class FixedDate extends Date { static now(){return 20000;} }
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,
    {exports,Date:FixedDate,console,require:name=>{assert.ok(name in dependencies,name);return dependencies[name];}});
  return exports;
}
const normalize=value=>JSON.parse(JSON.stringify(value));
const adaptive=load('lib/adaptive.ts'), rules=load('lib/leaderboard-rules.ts');
const courses=['unit1','unit2','unit3a'].map(id=>({id,bank:JSON.parse(fs.readFileSync('data/'+id+'.json','utf8'))}));
const {serialize}=load('lib/quiz-service.ts',{'cloudflare:workers':{env:{}},'./profile-images':{profilePhotoUrl:()=>null},'./progress-reset':{},'./adaptive':adaptive,'./courses':{COURSES:courses},'./leaderboard-rules':rules,'./study-coach':{}});
const {mergeSessionUpdate}=load('lib/session-updates.ts');
const session=(mode='learn',guest=false,count=100)=>({id:'test',module_id:'unit2',mode,user_id:guest?null:'test-user',guest_id:guest?'test-guest':null,started_at:1000,deadline:null,completed_at:null,data:{items:courses[1].bank.slice(0,count).map(q=>({...q,options:[2,0,3,1]})),answers:{},hints:[],nudges:{},...(mode==='learn'&&!guest?{adaptive:adaptive.initialAdaptive()}: {})}});
const same=(merged,full)=>assert.deepEqual(normalize(merged),normalize(full));
let s=session(), previous=normalize(serialize(s));
const firstId=previous.items[0].id, originalChoices=previous.items[0].choices;
s.data.hints=['0'];
let update=normalize(serialize(s,true)),merged=mergeSessionUpdate(previous,update);
same(merged,serialize(s));
assert.equal(merged.items[0].hintRevealed,true);
assert.equal(merged.items[0].correct,undefined);
assert.equal(merged.items[0].choices,originalChoices,'Static choices retain their reference');
assert.equal(merged.items[1],previous.items[1],'Unchanged questions retain their reference');
assert.equal(update.items[0].hint,undefined,'Do not resend the loaded hint text');
const fullBytes=JSON.stringify(serialize(s)).length, updateBytes=JSON.stringify(update).length;
assert.ok(updateBytes<fullBytes*.5,'Hint update is less than half the full session');
previous=merged;
for(let i=0;i<6;i++) {
  const q=s.data.items[i];
  s.data.answers[i]=i%2?q.options[0]:q.answer;
  s.data.adaptive=adaptive.advanceAdaptive(s.data.adaptive,q,s.data.answers[i]===q.answer);
  s.data.items=adaptive.arrangeNext(s.data.items,i+1,s.data.adaptive.target,s.data.adaptive.lastCorrect?undefined:q.sectionId);
  const next=mergeSessionUpdate(previous,normalize(serialize(s,true)));
  same(next,serialize(s));
  assert.equal(next.items[i].id,q.id);
  assert.deepEqual(next.items[i].choices,previous.items.find(x=>x.id===q.id).choices);
  previous=next;
}
assert.equal(previous.items[0].id,firstId);
// Responses from another tab can change any mutable field. Clear stale fields
// rather than keeping old feedback when the authoritative update omits it.
const stale={...previous,items:previous.items.map(q=>({...q,nudge:'old clue'}))};
same(mergeSessionUpdate(stale,normalize(serialize(s,true))),serialize(s));
const bad=normalize(serialize(s,true));bad.items[0].id='unknown';assert.throws(()=>mergeSessionUpdate(previous,bad));
const duplicate=normalize(serialize(s,true));duplicate.items[1].id=duplicate.items[0].id;assert.throws(()=>mergeSessionUpdate(previous,duplicate));
assert.throws(()=>mergeSessionUpdate({...previous,id:'other'},normalize(serialize(s,true))));
const exam=session('exam',false,10);exam.data.answers[0]=exam.data.items[0].answer;
const protectedFull=normalize(serialize(exam)),protectedPatch=normalize(serialize(exam,true));
for(const q of protectedPatch.items)for(const key of ['correct','explanation','hint','nudge','learning','coachClue'])assert.equal(q[key],undefined,'Test feedback remains protected');
same(mergeSessionUpdate(protectedFull,protectedPatch),protectedFull);
exam.completed_at=18000;const finished=normalize(serialize(exam,true));
assert.equal(finished.compact,undefined);assert.ok(finished.items.every(q=>Number.isInteger(q.correct)));
assert.equal(mergeSessionUpdate(protectedFull,finished),finished);
const guest=session('learn',true,10),guestBefore=normalize(serialize(guest));guest.data.answers[0]=guest.data.items[0].answer;
same(mergeSessionUpdate(guestBefore,normalize(serialize(guest,true))),serialize(guest));
guest.completed_at=19000;const gated=serialize(guest,true);assert.equal(gated.done,true);assert.equal(gated.items.length,0);assert.equal(gated.score,undefined);
console.log(`PASS: exact full/compact parity, adaptive order and choices, stale state clearing, Test/guest boundaries, and immutable question reuse. Hint payload ${fullBytes.toLocaleString()} → ${updateBytes.toLocaleString()} bytes (${Math.round((1-updateBytes/fullBytes)*100)}% smaller).`);

if(!process.argv.includes('--api'))process.exit(0);
const base='http://127.0.0.1:5173';
const login=await fetch(base+'/signin-with-chatgpt?return_to=/',{redirect:'manual'}),cookie=login.headers.getSetCookie().map(s=>s.split(';')[0]).join('; ');
async function request(path,body,status=200){const r=await fetch(base+'/api/'+path,{method:body?'POST':'GET',headers:{Cookie:cookie,Origin:base,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});const d=await r.json();assert.equal(r.status,status,JSON.stringify(d));return d;}
const boot=await request('bootstrap');if(!boot.profile)await request('profile',{name:'Atlas Preview',avatar:1});
let live=await request('sessions',{moduleId:'unit2',count:10,mode:'learn',adaptive:true});
const withoutClock=value=>{const {serverNow,elapsedMs,...rest}=value;return normalize(rest);};
for(let i=0;i<3;i++){
  const q=live.items[i],hint=await request('sessions/'+live.id+'/hint',{index:i,questionId:q.id,compact:true});
  assert.equal(hint.compact,true);live=mergeSessionUpdate(live,hint);
  assert.equal(live.items[i].hintRevealed,true);
  assert.deepEqual(withoutClock(live),withoutClock(await request('sessions/'+live.id)));
  const answered=await request('sessions/'+live.id+'/answer',{index:i,choice:i%4,questionId:q.id,compact:true});
  assert.equal(answered.compact,true);live=mergeSessionUpdate(live,answered);
  assert.deepEqual(withoutClock(live),withoutClock(await request('sessions/'+live.id)));
}
const oldClient=await request('sessions/'+live.id+'/hint',{index:3,questionId:live.items[3].id});assert.equal(oldClient.compact,undefined);assert.ok(oldClient.items[3].prompt);
const test=await request('sessions',{moduleId:'unit3a',count:10,mode:'exam'});
await request('sessions/'+test.id+'/hint',{index:0,questionId:test.items[0].id,compact:true},403);
const submitted=await request('sessions/'+test.id+'/answer',{index:0,choice:0,questionId:test.items[0].id,compact:true});
assert.ok(submitted.items.every(q=>q.correct===undefined&&q.explanation===undefined));
const final=await request('sessions/'+test.id+'/finish',{});assert.equal(final.done,true);assert.equal(final.compact,undefined);assert.equal(final.items.length,10);
assert.equal((await request('bootstrap')).progressEpoch.at,boot.progressEpoch.at);
console.log('PASS: real API compact hint/answer persistence and reconstruction, older-client full responses, Test boundaries, final review, and unchanged progress epoch.');
