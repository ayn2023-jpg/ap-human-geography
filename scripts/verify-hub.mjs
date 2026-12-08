import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import ts from 'typescript';
import {loadCourseRegistry} from './load-course-registry.mjs';
const banks=Object.fromEntries(['unit1','unit2','unit3a'].map(id=>[id,JSON.parse(fs.readFileSync(`data/${id}.json`,'utf8'))]));
const integrity=JSON.parse(fs.readFileSync('preserved/bank-integrity.json','utf8'));
for(const [f,hash] of Object.entries(integrity.hashes))assert.equal(crypto.createHash('sha256').update(fs.readFileSync('preserved/'+f)).digest('hex'),hash,'Original bank changed: '+f);
for(const [id,bank] of Object.entries(banks)){assert.equal(bank.length,100);assert.equal(new Set(bank.map(q=>q.id)).size,bank.length);for(const q of bank){assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);assert.ok(q.hint&&q.explanation&&q.sourceUrl);}}
const exports=loadCourseRegistry();
for(const id of Object.keys(banks)){
 for(const count of [1,10,20,50,banks[id].length-1,banks[id].length])for(let k=0;k<20;k++){
  const q=exports.pickQuestions(id,count);assert.equal(q.length,count);assert.equal(new Set(q.map(x=>x.id)).size,count);assert.ok(q.filter(x=>x.math).length<=Math.floor(count/30));
  if(count>=10)assert.equal(new Set(q.map(x=>x.sectionId)).size,id==='unit3a'?8:id==='unit2'?10:7,'Core quizzes cover each unit’s sections');
 }
 const first=exports.pickQuestions(id,25),next=exports.pickQuestions(id,25,first.map(q=>q.id));assert.equal(new Set([...first,...next].map(q=>q.id)).size,50,'Short practice prioritizes unseen content within sections without adding calculations');
 assert.throws(()=>exports.pickQuestions(id,banks[id].length+1));
}
assert.equal(exports.findQuestion('unit3a','3a-1').id,'3a-1','Earlier bookmark snapshots remain available');
assert.ok(banks.unit3a.every(q=>q.id.startsWith('3a-core-')),'Legacy bank never enters new sessions');
console.log('PASS: original bank archives, 100 revised Unit 3A questions, three-course core sampling, 8-section coverage, unseen priority, unique choices, count limits, and historical bookmark lookup.');
if(!process.argv.includes('--api'))process.exit(0);
const base='http://127.0.0.1:5173';
async function req(path,body,cookie='',method=body?'POST':'GET',origin=base){const r=await fetch(base+'/api/'+path,{method,headers:{...(body?{'Content-Type':'application/json',Origin:origin}:{}),...(cookie?{Cookie:cookie}:{})},body:body?JSON.stringify(body):undefined});const raw=await r.text();let data;try{data=JSON.parse(raw)}catch{data={error:raw}}return {status:r.status,data,cookie:r.headers.getSetCookie().map(x=>x.split(';')[0]).join('; ')};}
for(const p of ['bootstrap','leaderboard','library?unit=unit3a']){const r=await req(p);assert.equal(r.status,p==='bootstrap'?200:401);if(p==='bootstrap')assert.equal(r.data.signedIn,false);}
assert.equal((await req('sessions',{moduleId:'unit3a',count:100})).status,401);
assert.equal((await req('guest',{},'','POST','https://other.example')).status,403);
let guest=await req('guest',{});assert.equal(guest.status,200);const gc=guest.cookie,gid=guest.data.id;assert.equal(guest.data.total,10);assert.ok(guest.data.items.every(x=>x.correct===undefined));assert.equal(new Set(guest.data.items.map(x=>x.id.startsWith('1-')?'unit1':x.id.startsWith('2-')?'unit2':'unit3a')).size,3,'Guest sample covers all courses');
assert.equal((await req('sessions/'+gid)).status,404);assert.equal((await req('sessions/'+gid+'/answer',{index:9,choice:0},gc)).status,409);
for(let i=0;i<10;i++){guest=await req('sessions/'+gid+'/answer',{index:i,choice:0},gc);assert.equal(guest.status,200);}
assert.equal(guest.data.done,true);assert.equal(guest.data.score,undefined);assert.deepEqual(guest.data.items,[]);
assert.equal((await req('guest',{},gc)).data.done,true);assert.equal((await req('sessions/'+gid+'/answer',{index:10,choice:0},gc)).data.score,undefined);
const login=await fetch(base+'/signin-with-chatgpt?return_to=/',{redirect:'manual'});const ac=login.headers.getSetCookie().map(x=>x.split(';')[0]).join('; ');assert.ok(ac,'Supported preview auth cookie');
await req('profile',{name:'Atlas Preview',avatar:1},ac);assert.equal((await req('sessions',{moduleId:'unit2',count:101,mode:'exam'},ac)).status,400);assert.equal((await req('sessions',{moduleId:'unit2',count:10,timed:true,minutes:0},ac)).status,400);
let s=(await req('sessions',{moduleId:'unit3a',count:100,mode:'exam'},ac)).data;assert.equal(s.total,100);assert.ok(s.items.every(q=>q.correct===undefined&&q.hint===undefined&&q.explanation===undefined&&q.learning===undefined));
assert.equal((await req('sessions/'+s.id+'/hint',{index:0},ac)).status,403);assert.equal((await req('sessions/'+s.id)).status,404);
const original=banks.unit3a;for(let i=0;i<100;i++){const q=s.items[i],correct=original.find(x=>x.id===q.id).choices[original.find(x=>x.id===q.id).answer];const a=await req('sessions/'+s.id+'/answer',{index:i,choice:q.choices.indexOf(correct)},ac);assert.equal(a.status,200);assert.equal(a.data.items[i].correct,undefined);}
const result=(await req('sessions/'+s.id+'/finish',{score:0},ac)).data;assert.equal(result.score,100);assert.equal(result.done,true);assert.ok(result.items.every(q=>q.explanation&&q.correct!==undefined));assert.equal((await req('sessions/'+s.id+'/finish',{},ac)).data.score,100);
assert.equal(result.leaderboard.eligible,false);assert.equal(result.leaderboard.status,'count');
const leaderboard=(await req('leaderboard?unit=unit3a',undefined,ac)).data.rows;assert.ok(leaderboard.every(x=>x.total===50&&x.moduleId==='unit3a'));assert.ok(leaderboard.every(x=>!('user_id' in x)&&!('email' in x)));
let partial=(await req('sessions',{moduleId:'unit2',count:10,mode:'learn'},ac)).data;
const parallel=await Promise.all([req(`sessions/${partial.id}/answer`,{index:0,choice:0},ac),req(`sessions/${partial.id}/answer`,{index:1,choice:0},ac)]);assert.ok(parallel.every(x=>x.status===200));partial=(await req('sessions/'+partial.id,undefined,ac)).data;assert.equal(partial.answered,2,'Concurrent answers survive');
partial=(await req('sessions/'+partial.id+'/finish',{},ac)).data;assert.equal(partial.done,true);assert.ok(partial.items.every(q=>q.correct!==undefined&&q.explanation),'Skipped answers can be reviewed');
const mark=result.items[0];await req('bookmarks',{questionId:mark.id,moduleId:'unit3a'},ac);const account=(await req('bootstrap',undefined,ac)).data;assert.ok(account.bookmarks.some(x=>x.id===mark.id));assert.ok(account.attempts.some(x=>x.id===result.id));
assert.equal((await req('bookmarks',{questionId:mark.id,moduleId:'unit3a'},'','DELETE')).status,401);
console.log('PASS: real local D1/API guest cap, result gate, owner checks, CSRF, count/time limits, 100-answer exam, server grading, idempotent completion, concurrent saves, bookmarks, persisted stats, and dynamic leaderboard.');
