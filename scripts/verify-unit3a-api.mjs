import assert from 'node:assert/strict';
import fs from 'node:fs';
const base='http://127.0.0.1:5173';
const login=await fetch(base+'/signin-with-chatgpt?return_to=/',{redirect:'manual'}),cookie=login.headers.getSetCookie().map(s=>s.split(';')[0]).join('; ');
async function api(path,body){const r=await fetch(base+'/api/'+path,{method:body?'POST':'GET',headers:{Cookie:cookie,Origin:base,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});const data=await r.json();assert.equal(r.status,200,JSON.stringify(data));return data;}
let boot=await api('bootstrap');if(!boot.profile)await api('profile',{name:'Atlas Preview',avatar:1});
assert.equal(boot.courses.find(c=>c.id==='unit3a').count,100);assert.equal(boot.courses.find(c=>c.id==='unit2').count,100);
const bank=JSON.parse(fs.readFileSync('data/unit3a.json','utf8')),old=JSON.parse(fs.readFileSync('preserved/unit3a/bank-v1.json','utf8'));
const library=await api('library?unit=unit3a');assert.equal(library.questions.length,50);assert.equal(library.terms.length,66);assert.equal(library.curriculum.sections.length,8);assert.ok(library.questions.every(q=>q.id.startsWith('3a-core-')));
const prior=boot.attempts.find(a=>a.moduleId==='unit3a');const priorSnapshot=prior?await api('sessions/'+prior.id):null;
let s=await api('sessions',{moduleId:'unit3a',count:50,mode:'learn',timed:false,minutes:5});assert.equal(s.total,50);assert.equal(s.timeLimitMs,3600000);assert.equal(new Set(s.items.map(q=>q.topic)).size,8);assert.ok(s.items.every(q=>q.id.startsWith('3a-core-')&&q.correct===undefined&&q.explanation===undefined));
const id=s.id;await api('sessions/'+id+'/hint',{index:0});
for(let i=0;i<50;i++){const q=s.items[i],original=bank.find(x=>x.id===q.id),choice=q.choices.indexOf(original.choices[original.answer]);const next=await api('sessions/'+id+'/answer',{index:i,choice});assert.equal(next.done,i===49);if(i===49)s=next;}
assert.equal(s.score,50);assert.equal(s.leaderboard.eligible,true);assert.ok(s.items.every(q=>q.explanation&&q.sourceUrl.includes('slide=id.')));
await api('bookmarks',{moduleId:'unit3a',questionId:bank[0].id});await api('bookmarks',{moduleId:'unit3a',questionId:old[0].id});boot=await api('bootstrap');
assert.equal(boot.bookmarks.find(b=>b.id===bank[0].id).question.prompt,bank[0].prompt);assert.equal(boot.bookmarks.find(b=>b.id===old[0].id).question.prompt,old[0].prompt);
if(priorSnapshot){const unchanged=await api('sessions/'+prior.id);assert.deepEqual(unchanged.items.map(q=>[q.id,q.prompt,q.choices]),priorSnapshot.items.map(q=>[q.id,q.prompt,q.choices]));}
console.log('PASS: live local API serves only the revised 100-question bank and 66 terms; all 8 topics appear in 50-question sessions; shuffled answers score correctly; fixed timer and auto-finish qualify; exact-slide explanations work; old/new bookmarks and past session snapshots remain distinct.');
