import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const read=file=>JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));
const bank=read('data/unit1.json'),terms=read('data/unit1-terms.json'),guide=read('data/unit1-curriculum.json'),source=read('content/unit1-sources.json').geography;
const deck='1JFgLzYK6su943TcoPuWltUrQjau3iLUfVZf7kIvGo9U';
assert.equal(bank.length,100);assert.equal(new Set(bank.map(q=>q.id)).size,100);assert.equal(guide.provenance,'class-slides');assert.equal(guide.revision,'class-v19');assert.equal(guide.sections.length,7);assert.equal(Object.keys(source.slides).length,229);
function cited(record,pages){
 assert.ok(pages?.length&&pages.every(n=>n>20&&source.slides[n]),'Academic class slides required');
 assert.ok(record.sourceUrl.includes(deck));assert.ok(record.sourceUrl.includes('slide=id.'+source.slides[pages[0]]));
}
for(const q of bank){cited(q,q.source.slides);assert.equal(q.source.deck,'geography');assert.doesNotMatch(q.prompt,/according to (?:the |your )?(?:slides|deck|lecture)|in (?:the|your) (?:slides|deck)|\b(?:18|19|20)\d{2}\b/i);assert.ok(q.learning&&q.nudge);}
for(const t of terms)cited(t,t.slides);
assert.ok(bank.filter(q=>q.math).length<=3);assert.equal(new Set(terms.map(t=>t.name)).size,terms.length);
const clue=bank.find(q=>q.focus==='Humanistic geography').nudge;assert.doesNotMatch(clue,/humanistic/i,'Approach clue must not name the answer');
assert.equal(crypto.createHash('sha256').update(fs.readFileSync('preserved/unit1/bank-v18.json')).digest('hex'),'69acc215cad295a000730b89c2ce2c8dd4eba49eb13de043d13149fb3349b437');
if(process.argv.includes('--sources')){
 const html=fs.readFileSync('../sources-v19/unit1.html');assert.equal(crypto.createHash('sha256').update(html).digest('hex'),source.sha256);
 const slides=read('../sources-v19/unit1.json');assert.equal(slides.length,229);
 for(const n of [24,59,87,125,155,204])assert.match(slides.find(s=>s.number===n).text,/I Can|National Standard|CO[:\-]/i);
}
console.log(`PASS: 100 Unit 1 class questions; ${terms.length} cited terms; exact links into the 229-slide deck; seven sections; subtle clues; minimal math; intact earlier bank.`);
