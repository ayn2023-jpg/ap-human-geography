import unit4Terms from '../data/unit4-terms.json';
import unit4Curriculum from '../data/unit4-curriculum.json';
import unit1Terms from '../data/unit1-terms.json';
import unit2Terms from '../data/unit2-terms.json';
import unit3Terms from '../data/unit3a-terms.json';
import unit3bTerms from '../data/unit3b-terms.json';
import unit1Curriculum from '../data/unit1-curriculum.json';
import unit2Curriculum from '../data/unit2-curriculum.json';
import unit3Curriculum from '../data/unit3a-curriculum.json';
import unit3bCurriculum from '../data/unit3b-curriculum.json';
import studyPrompts from '../data/study-prompts.json';
import studyDecks from '../data/study-decks.json';
import {pickCoreQuestions,type Question} from './courses';
export const STUDY_PROMPTS:Record<string,string>=studyPrompts;
export const STUDY_CONTENT:Record<string,{terms:any[];curriculum:any}>={
 unit1:{terms:unit1Terms,curriculum:unit1Curriculum},
 unit2:{terms:unit2Terms,curriculum:unit2Curriculum},
 unit3a:{terms:unit3Terms,curriculum:unit3Curriculum},
 unit3b:{terms:unit3bTerms,curriculum:unit3bCurriculum},
 unit4:{terms:unit4Terms,curriculum:unit4Curriculum},
};

export function studyCollection(course:{id:string;bank:Question[]}){
 const selectedIds=(studyDecks as Record<string,string[]>)[course.id];
 const byId=new Map(course.bank.map(question=>[question.id,question]));
 const selected=selectedIds
  ?selectedIds.map(id=>byId.get(id)).filter((question):question is Question=>!!question)
  :pickCoreQuestions(course.bank,Math.min(50,course.bank.length));
 const questions=selected.map(question=>({...question,studyPrompt:STUDY_PROMPTS[question.id]||question.prompt}));
 const content=STUDY_CONTENT[course.id]||{terms:[],curriculum:null};
 const curriculum=content.curriculum?{
  ...content.curriculum,
  questionCount:questions.length,
  sections:content.curriculum.sections.map((section:any)=>({...section,questionCount:questions.filter(question=>question.sectionId===section.id).length})),
 }:null;
 return {questions,terms:content.terms,curriculum};
}
