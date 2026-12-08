import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
const engine={};vm.runInNewContext(ts.transpileModule(fs.readFileSync('lib/adaptive.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{exports:engine});
const banks=Object.fromEntries(['unit1','unit2','unit3a'].map(id=>[id,JSON.parse(fs.readFileSync('data/'+id+'.json','utf8'))]));
const support=JSON.parse(fs.readFileSync('content/adaptive-support.json','utf8'));
assert.equal(Object.keys(support).length,300);
for(const [unit,bank] of Object.entries(banks)){
 assert.ok([1,2,3].every(n=>bank.some(q=>q.difficulty===n)),unit+' has every difficulty tier');
 for(const q of bank){assert.equal(q.nudge,support[q.id].nudge);assert.equal(q.difficulty,support[q.id].difficulty);assert.ok(q.nudge.length>=25&&q.nudge.length<=190);assert.ok(!q.nudge.toLowerCase().includes(q.choices[q.answer].toLowerCase()),q.id+' never names its full answer');}
 let items=[...bank],state=engine.initialAdaptive();const original=items.map(q=>q.id).sort().join();
 items=engine.arrangeNext(items,0,state.target);
 for(let i=0;i<items.length;i++){
  const q=items[i],correct=i%3!==1,prefix=items.slice(0,i+1).map(q=>q.id).join();state=engine.advanceAdaptive(state,q,correct);
  assert.equal(state.target,Math.max(1,Math.min(3,q.difficulty+(correct?1:-1))));
  const nearest=i+1<items.length?Math.min(...items.slice(i+1).map(q=>Math.abs(q.difficulty-state.target))):null;
  items=engine.arrangeNext(items,i+1,state.target,correct?undefined:q.sectionId);
  assert.equal(items.slice(0,i+1).map(q=>q.id).join(),prefix,'Answered prefix never moves');
  if(nearest!==null)assert.equal(Math.abs(items[i+1].difficulty-state.target),nearest,'Closest available tier is next');
  assert.equal(items.map(q=>q.id).sort().join(),original,'No repeats, replacements, or lost topic coverage');
 }
 assert.equal(state.answered,bank.length);
}
assert.equal(engine.initialAdaptive([]).target,2);assert.equal(engine.initialAdaptive([true,true,true,true]).target,2);assert.equal(engine.initialAdaptive(Array(10).fill(true)).target,3);assert.equal(engine.initialAdaptive(Array(10).fill(false)).target,1);
const secret='PRIVATE ANSWER';assert.ok(!engine.generateNudge({id:'old',answer:secret,hint:secret,explanation:secret}).includes(secret),'Legacy fallback does not read answers or explanations');
console.log('PASS: all 300 reviewed difficulty labels and answer-free nudges, history initialization, step-up/down bounds, nearest available tier, immutable answered prefixes, exact bank coverage, and safe legacy fallback.');
if(!process.argv.includes('--api'))process.exit(0);
const base='http://127.0.0.1:5173';
const login=await fetch(base+'/signin-with-chatgpt?return_to=/',{redirect:'manual'}),cookie=login.headers.getSetCookie().map(s=>s.split(';')[0]).join('; ');
async function request(path,body,status=200,auth=true){const r=await fetch(base+'/api/'+path,{method:body?'POST':'GET',headers:{...(auth?{Cookie:cookie}:{}),Origin:base,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});const d=await r.json();assert.equal(r.status,status,JSON.stringify(d));return d;}
const before=await request('bootstrap');if(!before.profile)await request('profile',{name:'Atlas Preview',avatar:1});
let s=await request('sessions',{moduleId:'unit2',count:50,mode:'learn',adaptive:true,timed:false});assert.ok(s.adaptive);assert.equal(s.timeLimitMs,3600000);
const selectedIds=s.items.map(q=>q.id).sort().join(),mix=[1,2,3].map(n=>s.items.filter(q=>q.difficulty===n).length);
await request('sessions/'+s.id+'/answer',{index:1,choice:0,questionId:s.items[1].id},409);
await request('sessions/'+s.id+'/answer',{index:0,choice:0},409);
await request('sessions/'+s.id+'/nudge',{index:0,questionId:'forged'},400);
await request('sessions/'+s.id+'/nudge',{index:1,questionId:s.items[1].id},409);
await request('sessions/'+s.id+'/nudge',{index:0,questionId:s.items[0].id},404,false);
const nudged=await request('sessions/'+s.id+'/nudge',{index:0,questionId:s.items[0].id});assert.ok(nudged.items[0].nudge);assert.equal(nudged.items[0].correct,undefined);assert.equal(nudged.items[0].explanation,undefined);assert.equal(nudged.items[0].hintRevealed,false);
assert.equal((await request('sessions/'+s.id+'/nudge',{index:0,questionId:s.items[0].id})).items[0].nudge,nudged.items[0].nudge,'Nudge generation is idempotent');
assert.equal((await request('sessions/'+s.id)).items[0].nudge,nudged.items[0].nudge,'Nudge survives refresh');
for(let i=0;i<50;i++){
 const q=s.items[i],source=banks.unit2.find(x=>x.id===q.id),right=q.choices.indexOf(source.choices[source.answer]),correct=i!==1,choice=correct?right:(right+1)%4;
 const prefix=s.items.slice(0,i+1).map(q=>q.id).join(),target=Math.max(1,Math.min(3,q.difficulty+(correct?1:-1))),dist=i<49?Math.min(...s.items.slice(i+1).map(q=>Math.abs(q.difficulty-target))):null;
 const body={index:i,choice,questionId:q.id};s=await request('sessions/'+s.id+'/answer',body);
 assert.equal(s.items[i].selected,choice);assert.equal(s.adaptive.answered,i+1);assert.equal(s.adaptive.target,target);assert.equal(s.items.slice(0,i+1).map(q=>q.id).join(),prefix);assert.equal(s.items.map(q=>q.id).sort().join(),selectedIds);assert.deepEqual([1,2,3].map(n=>s.items.filter(q=>q.difficulty===n).length),mix);
 if(dist!==null)assert.equal(Math.abs(s.items[i+1].difficulty-target),dist);
 if(i===0){const repeated=await request('sessions/'+s.id+'/answer',{...body,choice:(choice+1)%4});assert.equal(repeated.adaptive.answered,1);assert.equal(repeated.adaptive.correct,1);assert.equal(repeated.items[0].selected,choice);await request('sessions/'+s.id+'/nudge',{index:0,questionId:q.id},409);}
}
assert.equal(s.done,true);assert.equal(s.score,49);assert.equal(s.leaderboard.eligible,true,'Adaptive Study still qualifies under 50/60 rules');
const resumed=await request('sessions/'+s.id);assert.deepEqual(resumed.adaptive,s.adaptive);
const next=await request('sessions',{moduleId:'unit2',count:10,mode:'learn',adaptive:true});assert.equal(next.adaptive.fromHistory,true);assert.equal(next.adaptive.start,3,'Recent owned performance sets the next starting level');
const exam=await request('sessions',{moduleId:'unit3a',count:10,mode:'exam',adaptive:true});assert.equal(exam.adaptive,undefined);assert.ok(exam.items.every(q=>q.nudge===undefined&&q.hint===undefined&&q.correct===undefined));await request('sessions/'+exam.id+'/nudge',{index:0,questionId:exam.items[0].id},403);
const fixed=await request('sessions',{moduleId:'unit3a',count:10,mode:'learn',adaptive:false});assert.equal(fixed.adaptive,undefined);await request('sessions/'+fixed.id+'/answer',{index:4,choice:0});
const race=await request('sessions',{moduleId:'unit1',count:10,mode:'learn',adaptive:true}),raceBody={index:0,choice:0,questionId:race.items[0].id};await Promise.all([request('sessions/'+race.id+'/answer',raceBody),request('sessions/'+race.id+'/answer',raceBody)]);assert.equal((await request('sessions/'+race.id)).adaptive.answered,1,'Concurrent duplicate answers advance once');
assert.equal((await request('bootstrap')).progressEpoch.at,before.progressEpoch.at);
console.log('PASS: real local API adjusts the next difficulty after correct/wrong answers, preserves question sets and timing, persists history and nudges, blocks forward/stale/foreign submissions, handles concurrent duplicates once, and keeps Test feedback protected.');
