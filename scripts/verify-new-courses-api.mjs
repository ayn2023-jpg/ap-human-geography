import assert from 'node:assert/strict';
import fs from 'node:fs';
const base='http://127.0.0.1:5173';
const login=await fetch(base+'/signin-with-chatgpt?return_to=/',{redirect:'manual'}),cookie=login.headers.getSetCookie().map(s=>s.split(';')[0]).join('; ');
async function api(path,body,status=200){const r=await fetch(base+'/api/'+path,{method:body?'POST':'GET',headers:{Cookie:cookie,Origin:base,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});const d=await r.json();assert.equal(r.status,status,JSON.stringify(d));return d;}
const before=await api('bootstrap');assert.equal(before.courses.length,3);assert.equal(before.progressEpoch.id,'atlas-launch-11');
if(!before.profile)await api('profile',{name:'Atlas Preview',avatar:1});
const banks=Object.fromEntries(['unit1','unit2'].map(id=>[id,JSON.parse(fs.readFileSync(`data/${id}.json`,'utf8'))]));
const board3=await api('leaderboard?unit=unit3a');
for(const unit of ['unit1','unit2']){
 const library=await api('library?unit='+unit);assert.equal(library.questions.length,50);assert.ok(library.questions.every(q=>q.id.startsWith(unit==='unit1'?'1-core-':'2-core-')));assert.equal(library.curriculum.provenance,'class-slides');assert.ok(library.questions.every(q=>q.learning&&q.sourceUrl));
 if(unit==='unit1'){assert.ok(library.curriculum.sources[0].url.includes('1JFgLzYK6su943TcoPuWltUrQjau3iLUfVZf7kIvGo9U'));assert.equal(library.curriculum.sections.length,7);}
 for(const mode of ['learn','exam']){
  let s=await api('sessions',{moduleId:unit,count:50,mode,timed:false,minutes:1});assert.equal(s.total,50);assert.equal(s.timeLimitMs,3600000);assert.equal(new Set(s.items.map(q=>q.topic)).size,unit==='unit1'?7:10);
  assert.ok(s.items.every(q=>q.correct===undefined&&q.explanation===undefined));assert.ok(s.items.every(q=>mode==='learn'?!!q.learning:q.learning===undefined&&q.hint===undefined));
  const id=s.id;for(let i=0;i<50;i++){const q=s.items[i],bank=banks[unit].find(x=>x.id===q.id);s=await api(`sessions/${id}/answer`,{index:i,choice:q.choices.indexOf(bank.choices[bank.answer])});}
  assert.equal(s.done,true);assert.equal(s.score,50);assert.equal(s.leaderboard.eligible,true);assert.ok(s.items.every(q=>q.learning&&q.explanation));
  const board=await api('leaderboard?unit='+unit);assert.equal(board.myEntry.correct,50);assert.equal(board.rows.filter(r=>r.isYou).length,1);assert.ok(board.rows.every(r=>r.moduleId===unit));
 }
 await api('bookmarks',{moduleId:unit,questionId:banks[unit][0].id});
}
await api('sessions',{moduleId:'unit1',count:101,mode:'exam'},400);
let full=await api('sessions',{moduleId:'unit1',count:100,mode:'exam',timed:false});assert.equal(full.total,100);assert.equal(new Set(full.items.map(q=>q.id)).size,100);
const fullId=full.id;for(let i=0;i<100;i++){const q=full.items[i],b=banks.unit1.find(x=>x.id===q.id);full=await api(`sessions/${fullId}/answer`,{index:i,choice:q.choices.indexOf(b.choices[b.answer])});}
full=await api(`sessions/${fullId}/finish`,{});assert.equal(full.score,100);assert.equal(full.leaderboard.eligible,false);
await api('bookmarks',{moduleId:'unit2',questionId:'2-1'});
const after=await api('bootstrap');assert.equal(after.progressEpoch.at,before.progressEpoch.at);for(const bank of Object.values(banks))assert.ok(after.bookmarks.some(b=>b.id===bank[0].id));assert.ok(after.bookmarks.some(b=>b.id==='2-1'&&b.question.prompt===JSON.parse(fs.readFileSync('preserved/unit2/bank-v1.json'))[0].prompt));
for(const old of before.attempts)assert.ok(after.attempts.some(a=>a.id===old.id),'Existing scores preserved');
assert.deepEqual(await api('leaderboard?unit=unit3a'),board3,'New courses never change Unit 3A standings');
console.log('PASS: both new libraries, class-deck provenance, Study/Test coaching boundaries, all-section 50-question grading in both modes, fixed timer, independent boards, a full 100-answer Unit 1 Test, old/new bookmarks, retained progress, and no repeated dashboard reset.');
