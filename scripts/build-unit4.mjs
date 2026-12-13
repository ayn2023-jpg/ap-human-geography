import assert from 'node:assert/strict';
import fs from 'node:fs';

const title = 'Political Geography';
const sourceUrl = 'https://docs.google.com/presentation/d/1dTED2lDXKjzVGgH75iitz74cFCiEcatJdSCLmgReKVc/edit';
const sections = [];
const bank = [];
const prompts = {};
const visuals = {
  sea: {type:'steps',caption:'Opposing coasts • conceptual cross-section',nodes:['Coast A','60 nautical miles','Line X','60 nautical miles','Coast B']},
  government: {type:'table',caption:'Two ways to allocate governing power',headers:['Country','National power','Regional power'],rows:[['A','Constitution assigns national powers','Constitution protects regional powers'],['B','National legislature holds ultimate power','National legislature can change local powers']]},
  shapes: {type:'table',caption:'Sample territories',headers:['Territory','Form'],rows:[['A','Round main body without extensions'],['B','Broad main body with a narrow corridor extending outward'],['C','Two separate islands']]},
  votes: {type:'table',caption:'Group A’s share in three equal-population districts',headers:['District','Group A'],rows:[['1','90%'],['2','25%'],['3','25%']]},
};
const topics = {
  states: ['Statehood and sovereignty','Disputed territories','Maritime zones'],
  development: ['Nation and state','Decolonization','Indirect influence'],
  power: ['Federal and unitary systems','Devolution and cooperation','Political and military alliances'],
  boundaries: ['Boundary types','State shapes','Electoral geography'],
};
let current;
for (const line of fs.readFileSync('content/unit4-questions.txt','utf8').trim().split(/\r?\n/)) {
  if (line.startsWith('# ')) {
    const [id,name] = line.slice(2).split('|');
    current = {id,title:name,takeaway:'Review '+topics[id].join(', ').toLowerCase()+'.',concepts:topics[id],sourceUrl,sourceLabel:'Chapter 8 class slides',questionCount:0};
    sections.push(current);
    continue;
  }
  const fields = line.split('|');
  assert.equal(fields.length,8,line);
  const [reference,prompt,correct,...rest] = fields;
  const [wrong1,wrong2,wrong3,hint,explanation] = rest;
  const [slide,visual] = reference.split('~');
  assert.ok(Number(slide)>0 && Number(slide)<=230,line);
  assert.ok(!visual || visuals[visual],line);
  const id = '4-core-'+String(bank.length+1).padStart(3,'0');
  const answer = [2,0,3,1][bank.length%4];
  const choices = [wrong1,wrong2,wrong3];
  choices.splice(answer,0,correct);
  assert.equal(new Set(choices).size,4,id);
  bank.push({id,topic:current.title,sectionId:current.id,focus:id,prompt,choices,answer,hint,explanation,sourceUrl,sourceLabel:'Chapter 8 class slides · slide '+slide,difficulty:visual?3:prompt.startsWith('Why')?2:1,math:false,...(visual?{visual:visuals[visual]}:{})});
  prompts[id] = prompt.replace(/^Which (feature|characteristic|activity|situation|theory|process|starting line|tactic|zone) /,'What $1 ');
  current.questionCount++;
}
assert.equal(bank.length,52);
assert.equal(new Set(bank.map(q=>q.prompt)).size,bank.length);
const curriculum = {revision:'class-4-v1',title,provenance:'class-slides',questionCount:bank.length,summary:'Work through the four key issues in your Chapter 8 slides, including maritime claims, government, boundary types, and elections.',sources:[{key:'slides',title:'Chapter 8 Political Geography',url:sourceUrl}],sections};
const terms = bank.filter(q=>/^[A-Za-z][A-Za-z '’–-]{2,32}$/.test(q.choices[q.answer]) && !/^\d|^Iran$|^NATO$|^Darfur$|^Southwest Asia$/.test(q.choices[q.answer])).map(q=>({id:q.id+'-term',name:q.choices[q.answer],definition:q.explanation.split('. ')[0]+(q.explanation.includes('. ')?'.':''),example:q.prompt,sourceUrl,sourceLabel:q.sourceLabel}));
const uniqueTerms=[...new Map(terms.map(t=>[t.name,t])).values()];
for (const [name,value] of Object.entries({unit4:bank,'unit4-terms':uniqueTerms,'unit4-curriculum':curriculum})) {
  fs.writeFileSync('data/'+name+'.json',JSON.stringify(value,null,2)+'\n');
}
const update = (name,updateObject) => {
  const file = 'data/'+name+'.json';
  const old = JSON.parse(fs.readFileSync(file,'utf8'));
  fs.writeFileSync(file,JSON.stringify({...old,...updateObject},null,2)+'\n');
};
update('study-decks',{unit4:bank.filter(q=>!['4-core-024','4-core-040'].includes(q.id)).map(q=>q.id)});
update('study-prompts',prompts);
console.log(`Unit 4: ${bank.length} practice questions, 50 study cards, ${uniqueTerms.length} glossary entries.`);
