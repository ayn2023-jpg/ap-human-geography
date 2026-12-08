import fs from 'node:fs';
import assert from 'node:assert/strict';
import * as unit1 from '../content/unit1-core.mjs';
import * as unit2 from '../content/unit2-core.mjs';
const sourceIndex=JSON.parse(fs.readFileSync('content/unit2-sources.json','utf8'));
const unit1Sources=JSON.parse(fs.readFileSync('content/unit1-sources.json','utf8'));
const questionIds=JSON.parse(fs.readFileSync('content/question-ids.json','utf8'));
const support=JSON.parse(fs.readFileSync('content/adaptive-support.json','utf8'));
const unit2Visuals={
 'Reading a population pyramid':{type:'pyramid',shape:'expanding',caption:'An illustrative age–sex diagram'},
 'Broad pyramid base':{type:'pyramid',shape:'expanding',caption:'Illustrative age structure A'},
 'Narrow pyramid base':{type:'pyramid',shape:'contracting',caption:'Illustrative age structure B'},
 'Youth dependency':{type:'pyramid',shape:'expanding',caption:'Illustrative age structure C'},
 'Elderly dependency':{type:'pyramid',shape:'aging',caption:'Illustrative age structure D'},
 'Low dependency pattern':{type:'pyramid',rows:[14,22,50,82,100,100,85,42,35],caption:'An illustrative working-age concentration'},
 'High dependency comparison':{type:'table',caption:'Two populations with different age compositions',headers:['Population','Children','Working-age adults','Older adults'],rows:[['A','Large share','Smaller share','Small share'],['B','Small share','Smaller share','Large share']]},
 'DTM stage 1':{type:'dtm',highlight:1,hideStage:true},
 'DTM stage 2':{type:'dtm',highlight:2,hideStage:true},
 'DTM stage 3':{type:'dtm',highlight:3,hideStage:true},
 'DTM stage 4':{type:'dtm',highlight:4,hideStage:true},
 'Possible DTM stage 5':{type:'dtm',highlight:5,hideStage:true},
 'Immigrant and emigrant':{type:'steps',caption:'One permanent international move',nodes:['Country A','Country B']},
 'Step migration':{type:'steps',caption:'A sequence of permanent moves',nodes:['Village','Town','Large city']},
};
function source(course,deck,pages){
 if(course===unit1){const info=unit1.DECKS[deck],pageId=unit1Sources[deck]?.slides[String(pages[0])];assert.ok(pageId,'Missing Unit 1 slide '+pages[0]);return {sourceLabel:`Geographic Skills · slide${pages.length>1?'s':''} ${pages.join(', ')}`,sourceUrl:`https://docs.google.com/presentation/d/${info.id}/edit?slide=id.${pageId}#slide=id.${pageId}`};}
 const info=unit2.DECKS[deck],id=sourceIndex[deck].slides[String(pages[0])];assert.ok(id);
 const currentPages=pages.map(page=>sourceIndex[deck].currentNumbers?.[page]??page);
 return {sourceLabel:`${deck==='population'?'Population':'Migration'} lecture · slide${currentPages.length>1?'s':''} ${currentPages.join(', ')}`,sourceUrl:`https://docs.google.com/presentation/d/${info.id}/edit?slide=id.${id}#slide=id.${id}`};
}
for(const [id,course] of [['unit1',unit1],['unit2',unit2]]){
 assert.equal(course.QUESTIONS.length,100);
 const coaches=new Map(course.LESSONS.map(l=>[l.id,l]));assert.equal(coaches.size,course.LESSONS.length);
 const bank=course.QUESTIONS.map((q,i)=>{
  assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);assert.ok(coaches.has(q.coach));
 assert.ok(support[questionIds[id][q.focus]],'Missing reviewed adaptive support for '+q.focus);
  const {choices,coach,...rest}=q,answer=i%4,ordered=[...choices];ordered.splice(answer,0,ordered.shift());
  assert.ok(q.slides.every(n=>(id==='unit1'?unit1Sources:sourceIndex)[q.deck].slides[String(n)]));
  return {id:questionIds[id][q.focus],...rest,...support[questionIds[id][q.focus]],choices:ordered,answer,learning:coaches.get(coach),...(id==='unit2'&&unit2Visuals[q.focus]?{visual:unit2Visuals[q.focus]}:{}),source:{deck:q.deck,slides:q.slides},...source(course,q.deck,q.slides)};
 });
 let terms;
 if(id==='unit2'){
  terms=JSON.parse(fs.readFileSync('preserved/unit2/learning-v1.json','utf8')).terms.map(t=>({...t,...source(course,t.source.deck,[t.source.slide])}));
  const corrections={
   'Natural increase rate (NIR)':['The percentage change caused by births minus deaths, excluding migration. With CBR and CDR per 1,000, NIR% = (CBR − CDR) ÷ 10.','A country can have natural decrease but total growth if net immigration offsets it.'],
   'Total fertility rate (TFR)':['The estimated births per woman if current age-specific fertility patterns continued through her childbearing years.','TFR is not births per thousand residents; that is CBR.'],
   'Total dependency ratio':['Children and older adults relative to working-age adults, commonly ages 0–14 and 65+ compared with ages 15–64.','This age-based measure does not count actual employment: not everyone of working age works.'],
   'Gravity model':['A model predicting more interaction between larger populations and less interaction as distance increases, other things equal.','Distance reduces predicted interaction; a larger destination does not by itself reduce attraction.'],
   'Refugee':['A person outside their country who needs international protection because return is unsafe under recognized protection grounds, such as persecution.','Not every international migrant or person displaced by a disaster automatically has refugee status.'],
   'Internally displaced person (IDP)':['Someone forced from home by conflict, violence, or disaster who remains inside their own country.','Crossing an international border is not part of this category.'],
   'Asylum seeker':['Someone seeking international protection whose claim has not yet been finally determined.','Seeking protection and being formally recognized as a refugee describe different stages.'],
  };
  for(const t of terms)if(corrections[t.name]){[t.definition,t.contrast]=corrections[t.name];}
  const overrides=JSON.parse(fs.readFileSync('content/unit2-term-overrides.json','utf8'));
  for(const {name,...fields} of overrides){const term=terms.find(t=>t.name===name);assert.ok(term,`Unknown Unit 2 term: ${name}`);Object.assign(term,fields);}
 }else{
  terms=JSON.parse(fs.readFileSync('content/unit1-terms.json','utf8')).map(t=>({...t,topic:course.SECTIONS.find(s=>s.id===t.sectionId).title,source:{deck:'geography',slides:t.slides},...source(course,'geography',t.slides)}));
 }
 const curriculum={revision:id==='unit1'?'class-v19':'concepts-v18',title:id==='unit1'?'Unit 1: Thinking Geographically':'Unit 2: understand population and migration',questionCount:bank.length,lessonCount:course.LESSONS.length,provenance:'class-slides',summary:id==='unit1'?unit1.PROVENANCE:'100 focused questions from your two class decks. Learn the relationships, compare close terms, and use the concept coach for another example. Only a few simple calculations are included.',sources:Object.entries(course.DECKS).map(([key,info])=>({key,...info,url:`https://docs.google.com/presentation/d/${info.id}/edit`,sourceSha256:(id==='unit1'?unit1Sources:sourceIndex)[key].sha256})),sections:course.SECTIONS.map(s=>({...s,...source(course,s.deck,[s.objectiveSlide]),questionCount:bank.filter(q=>q.sectionId===s.id).length}))};
 fs.writeFileSync(`data/${id}.json`,JSON.stringify(bank,null,2)+'\n');
 fs.writeFileSync(`data/${id}-terms.json`,JSON.stringify(terms,null,2)+'\n');
 fs.writeFileSync(`data/${id}-curriculum.json`,JSON.stringify(curriculum,null,2)+'\n');
 console.log(`${id}: ${bank.length} questions, ${terms.length} terms, ${course.LESSONS.length} concept coaches, ${course.SECTIONS.length} sections.`);
}
