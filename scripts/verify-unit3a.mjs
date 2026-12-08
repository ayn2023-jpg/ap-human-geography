import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {DECKS,QUESTIONS,SECTIONS} from '../content/unit3a-core.mjs';
const bank=JSON.parse(fs.readFileSync('data/unit3a.json','utf8'));
const terms=JSON.parse(fs.readFileSync('data/unit3a-terms.json','utf8'));
const curriculum=JSON.parse(fs.readFileSync('data/unit3a-curriculum.json','utf8'));
const sources=JSON.parse(fs.readFileSync('content/unit3a-sources.json','utf8'));
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
assert.equal(hash('preserved/unit2/bank-v1.json'),'eaa02553b8910ba41c2f65bde5754e47cd9b958a695e6ec13844f7633f3fcd51','Original Unit 2 questions preserved');
assert.equal(hash('data/unit2-learning.json'),'50f0b907d1224a19735fd1d1b91f6ae9ae4d15a035d7158265e0fba9938b6ecf','Unit 2 learning material unchanged');
assert.equal(hash('preserved/unit3a/bank-v1.json'),'43659088a3cbaa9019f636843356f045913c1f40f097129f558cee8bc211c245','Original Unit 3A adapter archived intact');
assert.equal(bank.length,100);assert.equal(terms.length,66);assert.equal(new Set(bank.map(q=>q.prompt.toLowerCase())).size,100);assert.equal(new Set(bank.map(q=>q.focus)).size,100,'Each question has a distinct focused learning point');
assert.equal(bank.filter(q=>q.source.deck==='culture').length,50);assert.equal(bank.filter(q=>q.source.deck==='language').length,50);
assert.deepEqual(SECTIONS.map(s=>bank.filter(q=>q.sectionId===s.id).length),[20,10,12,8,12,10,16,12]);
const ids=JSON.parse(fs.readFileSync('content/question-ids.json','utf8')).unit3a;
const lengths=[];
for(let i=0;i<bank.length;i++){
 const q=bank[i],authored=QUESTIONS[i];assert.equal(q.id,ids[q.focus]);assert.equal(q.choices[q.answer],authored.choices[0]);assert.deepEqual([...q.choices].sort(),[...authored.choices].sort());
 assert.equal(new Set(q.choices).size,4);assert.ok(q.hint.length>20&&q.explanation.length>40);assert.ok(q.source.slides.length>0);assert.ok(q.source.slides.every(n=>sources[q.source.deck].slides[String(n)]));
 assert.ok(q.sourceUrl.includes(DECKS[q.source.deck].id));assert.ok(q.sourceUrl.includes('slide=id.'+sources[q.source.deck].slides[String(q.source.slides[0])]));assert.ok(SECTIONS.some(s=>s.id===q.sectionId&&s.deck===q.source.deck));
 assert.ok(!q.math);assert.doesNotMatch(q.prompt,/\b(?:18|19|20)\d{2}\b|how many|what percentage|exact date/i,'No date, count, or percentage recall');
 lengths.push(q.choices[q.answer].length>Math.max(...q.choices.filter((x,j)=>j!==q.answer).map(x=>x.length)));
}
assert.deepEqual([0,1,2,3].map(i=>bank.filter(q=>q.answer===i).length),[25,25,25,25]);
assert.ok(lengths.filter(Boolean).length/bank.length<.4,'Correct answer is not usually the longest');
assert.equal(curriculum.sections.length,8);assert.ok(curriculum.sections.every(s=>s.sourceUrl.includes('slide=id.')&&s.questionCount>0));
assert.equal(new Set(bank.map(q=>q.learning?.id)).size,curriculum.lessonCount);
for(const q of bank)for(const field of ['title','rule','example','mixUp','practicePrompt','practiceAnswer'])assert.ok(q.learning?.[field]?.length>10,`${q.id}: complete concept coach ${field}`);
for(const t of terms){assert.ok(t.definition&&t.example&&t.contrast&&t.sourceUrl);assert.ok(SECTIONS.some(s=>s.id===t.sectionId));}
// Optional verification against the actual public slide downloads used for authoring.
if(process.argv.includes('--sources'))for(const [key,deck] of Object.entries(DECKS)){
 assert.equal(hash(`../sources-v18/${key}.html`),sources[key].sha256);const slides=JSON.parse(fs.readFileSync(`../sources-v18/${key}.json`,'utf8').replace(/^\uFEFF/,''));assert.equal(slides.length,deck.slideCount);
 for(const section of SECTIONS.filter(s=>s.deck===key))assert.match(slides.find(s=>s.number===section.objectiveSlide).text,/I Can/i,'Coverage traces to actual class objectives');
}
console.log(`PASS: 100 distinct focused questions across 8 verified objective sections, 66 study terms, exact-slide links, balanced answer keys, ${lengths.filter(Boolean).length}/100 strictly longest correct choices, no numerical trivia, original Unit 3A archive, and intact original Unit 2 archives.`);
