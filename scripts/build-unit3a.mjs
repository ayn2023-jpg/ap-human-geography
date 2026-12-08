import fs from 'node:fs';
import assert from 'node:assert/strict';
import {DECKS,SECTIONS,QUESTIONS} from '../content/unit3a-core.mjs';
import {TERMS} from '../content/unit3a-terms.mjs';
import {LESSONS} from '../content/unit3a-lessons.mjs';
const lessonByFocus=new Map();for(const {focuses,...lesson} of LESSONS)for(const focus of focuses){assert.ok(!lessonByFocus.has(focus),'Duplicate lesson focus');lessonByFocus.set(focus,lesson);}
const sourceIndex=JSON.parse(fs.readFileSync('content/unit3a-sources.json','utf8'));
function link(deck,slide){const info=DECKS[deck],pageId=sourceIndex[deck].slides[String(slide)];assert.ok(pageId,`Missing ${deck} slide ${slide}`);return `https://docs.google.com/presentation/d/${info.id}/edit?slide=id.${pageId}#slide=id.${pageId}`;}
const questionIds=JSON.parse(fs.readFileSync('content/question-ids.json','utf8'));
const support=JSON.parse(fs.readFileSync('content/adaptive-support.json','utf8'));
assert.equal(QUESTIONS.length,100);
const bank=QUESTIONS.map((q,i)=>{
 assert.ok(support[questionIds['unit3a'][q.focus]],'Missing reviewed adaptive support for '+q.focus);
 const {deck,slides,choices,...rest}=q,answer=i%4,ordered=[...choices];ordered.splice(answer,0,ordered.shift());
 assert.equal(choices.length,4);assert.equal(new Set(choices).size,4);assert.ok(slides.every(n=>sourceIndex[deck].slides[String(n)]));
 assert.ok(lessonByFocus.has(q.focus),`No concept coach for ${q.focus}`);
 return {id:questionIds.unit3a[q.focus],...rest,...support[questionIds['unit3a'][q.focus]],choices:ordered,answer,learning:lessonByFocus.get(q.focus),math:false,source:{deck,slides},sourceLabel:`${deck==='culture'?'Culture':'Language'} lecture · slide${slides.length>1?'s':''} ${slides.join(', ')}`,sourceUrl:link(deck,slides[0])};
});
const terms=TERMS.map((t,i)=>{const section=SECTIONS.find(s=>s.id===t.sectionId);return {id:`3a-core-term-${i+1}`,...t,...(t.name==='Developing language'?{verificationUrl:'https://scholars.sil.org/sites/scholars/files/gary_f_simons/presentation/simons_and_lewis_icldc_2013.pdf'}:{}),sourceUrl:link(section.deck,t.slides[0])};});
const curriculum={revision:'concepts-v18',title:'Unit 3A: understand the core ideas',questionCount:bank.length,lessonCount:new Set(bank.map(q=>q.learning.id)).size,summary:'Learn the core terms, compare related ideas, and apply them to short examples. Explanations and concept coaches show why an answer fits. The scope follows your class learning targets.',sources:Object.entries(DECKS).map(([deck,info])=>({...info,key:deck,url:`https://docs.google.com/presentation/d/${info.id}/edit`,sourceSha256:sourceIndex[deck].sha256})),sections:SECTIONS.map(s=>({...s,sourceUrl:link(s.deck,s.objectiveSlide),questionCount:bank.filter(q=>q.sectionId===s.id).length}))};
fs.writeFileSync('data/unit3a.json',JSON.stringify(bank,null,2)+'\n');
fs.writeFileSync('data/unit3a-terms.json',JSON.stringify(terms,null,2)+'\n');
fs.writeFileSync('data/unit3a-curriculum.json',JSON.stringify(curriculum,null,2)+'\n');
console.log(`Unit 3A: ${bank.length} focused questions, ${terms.length} study terms, ${curriculum.sections.length} objective sections.`);
