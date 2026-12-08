import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadCourseRegistry} from './load-course-registry.mjs';

const decks=JSON.parse(fs.readFileSync('data/study-decks.json','utf8'));
const prompts=JSON.parse(fs.readFileSync('data/study-prompts.json','utf8'));
const {COURSES}=loadCourseRegistry();
for(const [unit,ids] of Object.entries(decks)){
 const course=COURSES.find(course=>course.id===unit);
 assert.ok(course,'Unknown study deck '+unit);
 assert.equal(ids.length,50,unit+' must have 50 study cards');
 assert.equal(new Set(ids).size,50,unit+' has duplicate study cards');
 const bank=new Map(course.bank.map(question=>[question.id,question]));
 for(const id of ids){
  assert.ok(bank.has(id),'Study card missing from '+unit+': '+id);
  assert.ok(prompts[id]?.trim(),'Missing recall wording for '+id);
 }
 const allSections=new Set(course.bank.map(question=>question.sectionId));
 const selectedSections=new Set(ids.map(id=>bank.get(id).sectionId));
 for(const section of allSections)assert.ok(selectedSections.has(section),unit+' omits '+section);
 const visualCount=ids.filter(id=>bank.get(id).visual||bank.get(id).graphic).length;
 assert.ok(visualCount>0,unit+' needs visual practice');
}
console.log('Study decks verified: 50 distinct source-linked cards per unit, all unit topics, reviewed recall prompts, and visual practice.');
