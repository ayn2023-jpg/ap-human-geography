import assert from 'node:assert/strict';
import fs from 'node:fs';
import {unit3bVisual} from '../content/unit3b-visuals.mjs';

const sources={
 r:{title:'Chapter 6 · Religion slides',url:'https://docs.google.com/presentation/d/10lLhgBvQUmZZUIthbYL6sVCw8jVNUXF4ZpTGleOkcEo/edit',slides:187},
 e:{title:'Chapter 7 · Ethnicity slides',url:'https://docs.google.com/presentation/d/1Ib5Jkdtql4kSgWSQi4sRQOziTP1R9h5dKlXzleMVhI8/edit',slides:174},
 review:{title:'Unit 3B test review and map practice',url:'https://docs.google.com/document/d/1VyOb5Aa9QE6qoCmmxWN7KG5fNw9NOLaZ31bgDxfN9po/edit'},
 glossary:{title:'Chapter 7 vocabulary worksheet',url:'https://docs.google.com/document/d/1wRDcjDxWdVrR2o6G7FDRKOkLIBe8xFyjyizvFhwwLpA/edit'},
};
const sections=[
 ['religion-distribution','Religious types & distribution','r:6','Compare who a religion appeals to, how it is organized, and where its followers are concentrated.',['Universalizing and ethnic religions','Branch, denomination, sect, and congregation','Broad patterns of major faiths']],
 ['religion-diffusion','Religious hearths & diffusion','r:74','Distinguish where a religion began from where and how it spread.',['Relocation and hierarchical diffusion','Trade, missionaries, and migration','Diaspora and syncretism']],
 ['sacred-space','Sacred places & religious organization','r:120','Connect beliefs and practices to the physical and built landscape.',['Places of worship and pilgrimage','Calendars, funeral rites, and place names','Hierarchical and locally autonomous religions']],
 ['religion-conflict','Religion, territory & conflict','r:159','Use historical examples to explain how identity, political power, and sacred places can overlap.',['Abrahamic religions and Jerusalem','Historic divisions in Northern Ireland','Fundamentalism and political authority']],
 ['identity-distribution','Ethnic identity & distribution','e:6','Read ethnic settlement patterns at neighborhood, regional, and national scales.',['Race, ethnicity, and nationality','Enclaves, ethnoburbs, and cultural landscapes','Ethnic mosaic and population projections']],
 ['ethnic-migration','Migration & segregation','e:59','Connect movement and discriminatory policies to ethnic distributions.',['Atlantic slave trade and Great Migration','Apartheid, Jim Crow, and residential change','Acculturation, assimilation, and adaptation']],
 ['nations-forces','Nations, states & forces','e:102','Understand why identities and political borders sometimes align and sometimes overlap.',['Nation, state, nation-state, and stateless nation','Centripetal and centrifugal forces','Self-determination, partition, and balkanization']],
 ['ethnic-conflict','Ethnic conflict & displacement','e:145','Compare the goals and geographic effects of conflict, forced removal, and genocide.',['Ethnocentrism, xenophobia, and ethnic cleansing','Colonial borders and refugee movement','Examples from the class review']],
];
const read=file=>fs.readFileSync('content/'+file,'utf8').trim().split(/\r?\n/);
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function references(field,preferred){
 const refs=field.split(';').map(ref=>{
  const [key,values]=ref.split(':');
  assert.ok(sources[key],'Unknown source '+key);
  const slides=values?.split(',').map(Number)??[];
  assert.ok(slides.every(n=>Number.isInteger(n)&&n>0&&n<=sources[key].slides),'Invalid slide '+ref);
  return {key,slides};
 });
 const main=refs.find(x=>x.key===preferred)??refs[0];
 const source=sources[main.key];
 const suffix=main.slides.length?' · '+(main.slides.length===1?'slide ':'slides ')+main.slides.join(', '):'';
 return {sourceLabel:source.title+suffix,sourceUrl:source.url,source:refs};
}
const recall=new Set([1,2,3,4,5,6,9,11,12,13,15,24,25,27,29,32,34,35,38,44,48,50,60,61,65,68,72,73,75,77,78,80,83,84,85,89,90,91,92]);
const connect=new Set([19,21,22,31,37,42,46,51,55,57,63,66,70,74,82,86,88,93,94,95,96,98]);
const bank=[];
let sectionId;
const sectionTitles=new Map(sections.map(([id,title])=>[id,title]));
// Equal distribution in the source bank. Atlas also shuffles choices at run time.
const answerCycle=[1,3,0,2,2,0,3,1,3,2,1,0,0,1,2,3,3,0,2,1];
for(const line of read('unit3b-questions.txt')){
 if(line.startsWith('# ')){sectionId=line.slice(2);assert.ok(sectionTitles.has(sectionId));continue;}
 if(!line.trim())continue;
 const [reference,prompt,correct,...rest]=line.split('|');
 assert.equal(rest.length,5,'Malformed question: '+prompt);
 const [wrong1,wrong2,wrong3,hint,explanation]=rest;
 const [sourceField,figure]=reference.split('~');
 const n=bank.length+1,id='3b-'+String(n).padStart(3,'0'),answer=answerCycle[(n-1)%answerCycle.length];
 const choices=[wrong1,wrong2,wrong3];choices.splice(answer,0,correct);
 assert.equal(new Set(choices).size,4,id+' duplicate choices');
 assert.ok(hint&&explanation&&sectionId);
 assert.ok(!hint.toLowerCase().includes(correct.toLowerCase()),id+' hint contains correct option');
 bank.push({id,topic:sectionTitles.get(sectionId),sectionId,focus:slug(prompt),prompt,choices,answer,hint,explanation,...references(sourceField),...(figure?unit3bVisual(figure,id):{}),difficulty:recall.has(n)?1:connect.has(n)?3:2,math:false});
}
assert.equal(bank.length,100);
assert.equal(new Set(bank.map(q=>q.prompt)).size,bank.length);
const termList=read('unit3b-terms.txt').map(line=>{
 const [name,source,definition,example,contrast]=line.split('|');
 assert.ok(name&&source&&definition&&example&&contrast,line);
 const verificationUrl=name==='Genocide'?'https://www.un.org/en/genocide-prevention/definition':undefined;
 return {id:'3b-term-'+slug(name),name,definition,example,contrast,...references(source,'glossary'),...(verificationUrl?{verificationUrl}:{})};
});
assert.equal(new Set(termList.map(t=>t.id)).size,termList.length);
const curriculum={
 revision:'class-3b-v1',title:'Religion & Ethnicity',provenance:'class-slides',questionCount:bank.length,
 summary:'Use the vocabulary to explain why religions and ethnic groups are distributed the way they are. Practice reading maps, diagrams, and tables alongside short examples from both chapters.',
 sources:Object.entries(sources).map(([key,{title,url}])=>({key,title,url})),
 sections:sections.map(([id,title,source,takeaway,concepts])=>({id,title,takeaway,concepts,...references(source),questionCount:bank.filter(q=>q.sectionId===id).length})),
};
assert.ok(curriculum.sections.every(s=>s.questionCount>=8));
for(const [name,value] of [['unit3b',bank],['unit3b-terms',termList],['unit3b-curriculum',curriculum]]){
 fs.writeFileSync('data/'+name+'.json',JSON.stringify(value,null,2)+'\n');
}
const visuals=bank.filter(q=>q.graphic||q.visual).length;
console.log(`Unit 3B: ${bank.length} questions, ${visuals} visual questions, ${termList.length} glossary entries, ${curriculum.sections.length} class objectives.`);
