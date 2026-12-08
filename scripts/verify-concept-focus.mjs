import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
const banks=Object.fromEntries(['unit2','unit3a'].map(id=>[id,read(`data/${id}.json`)]));
const ids=read('content/question-ids.json');
for(const [unit,bank] of Object.entries(banks)){
 assert.equal(bank.length,100);
 for(const q of bank){
  assert.equal(q.id,ids[unit][q.focus]);
  const prose=[q.prompt,...q.choices,q.hint,q.nudge,q.explanation,...Object.values(q.learning)].join(' ');
  assert.doesNotMatch(prose,/(?:in|from) (?:your |the |these )?(?:class )?slides|according to the lecture|the lecture (?:shows|emphasizes|discusses|contrasts)/i,'Questions must stand on their own');
 }
}
const languageProse=JSON.stringify(banks.unit3a.map(({sourceLabel,sourceUrl,source,...q})=>q));
assert.doesNotMatch(languageProse,/Switzerland|Belgium|Canada|Angles|Saxons|Jutes|Normans/i,'No country-case or tribal-name recall in active Unit 3A study material');
const guide=read('data/unit3a-curriculum.json');
assert.doesNotMatch(JSON.stringify(guide.sections),/Switzerland|Belgium|Canada|Norman/i,'Section guides teach concepts too');
const required={unit2:['Population concentration','Population momentum','Slower growth versus decline','Boserup\'s thesis','Disease mapping','Population-center shifts','National-origin quota system','Immigration reform and preferences','IRCA policy combination','Changing migration roles'],unit3a:['Folk culture','Popular culture','Folk and popular cultural production','From local activity to mass culture','Glocalization','Neolocalism','Placelessness','Time-space compression','Common ancestry','Largest language families','Major Indo-European branches','Reconstructed ancestral language','Borrowing versus ancestry','Kurgan warrior hypothesis','Anatolian farmer hypothesis','Language identity and political conflict','Local voice in multilingual societies','Multilingual public services']};
for(const [unit,focuses] of Object.entries(required))for(const focus of focuses)assert.ok(banks[unit].some(q=>q.focus===focus),`${unit} retains ${focus}`);
for(const [oldFocus,newFocus] of [['Belgium: language and political division','Language identity and political conflict'],['Switzerland: multilingual cooperation','Local voice in multilingual societies'],['Canada: bilingual cooperation','Multilingual public services']])assert.equal(ids.unit3a[oldFocus],ids.unit3a[newFocus],'Repurposed concepts retain published IDs');
assert.equal(banks.unit2.filter(q=>q.math).length,2);
assert.equal(new Set(banks.unit2.map(q=>q.sectionId)).size,10);
assert.equal(new Set(banks.unit3a.map(q=>q.sectionId)).size,8);
console.log('PASS: 200 concept-focused questions; self-contained study text; country/tribal recall removed; core models, families, policies, and all existing sections retained; stable IDs; two Unit 2 calculations.');
