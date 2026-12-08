import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {loadCourseRegistry} from './load-course-registry.mjs';
import * as unit1 from '../content/unit1-core.mjs';
import * as unit2 from '../content/unit2-core.mjs';
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
assert.equal(hash('preserved/unit2/bank-v1.json'),'eaa02553b8910ba41c2f65bde5754e47cd9b958a695e6ec13844f7633f3fcd51');
assert.equal(hash('preserved/unit2/learning-v1.json'),'50f0b907d1224a19735fd1d1b91f6ae9ae4d15a035d7158265e0fba9938b6ecf');
const sources=JSON.parse(fs.readFileSync('content/unit2-sources.json','utf8'));
const unit1Sources=JSON.parse(fs.readFileSync('content/unit1-sources.json','utf8'));
const ids=JSON.parse(fs.readFileSync('content/question-ids.json','utf8'));
const r=loadCourseRegistry();assert.deepEqual(Array.from(r.COURSES,c=>c.id),['unit1','unit2','unit3a']);
for(const [id,authored] of [['unit1',unit1],['unit2',unit2]]){
 const course=r.COURSES.find(c=>c.id===id),bank=course.bank,guide=JSON.parse(fs.readFileSync(`data/${id}-curriculum.json`,'utf8'));
 const expected=100;assert.equal(bank.length,expected);for(const field of ['id','prompt','focus'])assert.equal(new Set(bank.map(q=>q[field])).size,expected);for(const q of bank)assert.equal(q.id,ids[id][q.focus]);
 assert.deepEqual([0,1,2,3].map(n=>bank.filter(q=>q.answer===n).length),[25,25,25,25]);
 assert.ok(bank.filter(q=>q.choices[q.answer].length>Math.max(...q.choices.filter((_,i)=>i!==q.answer).map(c=>c.length))).length<40);
 assert.equal(new Set(bank.map(q=>q.learning.id)).size,authored.LESSONS.length);
 for(let i=0;i<bank.length;i++){
  const q=bank[i];assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);assert.equal(q.choices[q.answer],authored.QUESTIONS[i].choices[0]);assert.ok(q.hint.length>20&&q.explanation.length>45);
  for(const field of ['rule','example','mixUp','practicePrompt','practiceAnswer'])assert.ok(q.learning[field]?.length>10);
  if(id==='unit1'){assert.ok(q.source.slides.every(n=>unit1Sources.geography.slides[String(n)]));assert.ok(q.sourceUrl.includes(unit1.DECKS.geography.id));assert.ok(q.sourceUrl.includes('slide=id.'+unit1Sources.geography.slides[String(q.source.slides[0])]))}
  else {assert.ok(q.source.slides.every(n=>sources[q.source.deck].slides[String(n)]));assert.ok(q.sourceUrl.includes('slide=id.'+sources[q.source.deck].slides[String(q.source.slides[0])]))}
 }
 assert.equal(guide.sections.length,id==='unit1'?7:10);assert.equal(guide.questionCount,expected);assert.equal(guide.provenance,'class-slides');
 for(const count of [1,10,25,50,expected-1,expected])for(let i=0;i<25;i++){
  const chosen=r.pickQuestions(id,count);assert.equal(chosen.length,count);assert.equal(new Set(chosen.map(q=>q.id)).size,count);assert.ok(chosen.filter(q=>q.math).length<=Math.floor(count/30));
  if(count>=guide.sections.length)assert.equal(new Set(chosen.map(q=>q.sectionId)).size,guide.sections.length);
 }
 assert.throws(()=>r.pickQuestions(id,expected+1));
}
assert.ok(r.findQuestion('unit2','2-1'));assert.ok(r.findQuestion('unit2','2-core-001'));assert.ok(r.COURSES.find(c=>c.id==='unit2').bank.every(q=>q.id.startsWith('2-core-')));
assert.equal(r.COURSES.find(c=>c.id==='unit2').bank.filter(q=>q.math).length,2);
assert.match(fs.readFileSync('lib/progress-reset.ts','utf8'),/DASHBOARD_RESET_ID='atlas-dashboard-29'/,'Owner-requested reset version is fixed');
if(process.argv.includes('--sources'))for(const [key,count] of [['population',160],['migration',141]]){
 assert.equal(hash(`../sources-v18/${key}.html`),sources[key].sha256);const slides=JSON.parse(fs.readFileSync(`../sources-v18/${key}.json`,'utf8').replace(/^\uFEFF/,''));assert.equal(slides.length,count);
 for(const section of unit2.SECTIONS.filter(s=>s.deck===key))assert.match(slides.find(s=>s.number===section.objectiveSlide).text,/I Can/i);
}
console.log('PASS: 100 Unit 1 and 100 Unit 2 distinct questions; complete concept coaches; source provenance and exact-slide links; balanced keys; no longest-answer bias; 7/10-section sampling; only two Unit 2 calculations; immutable legacy banks; fixed build-cleanup version.');
