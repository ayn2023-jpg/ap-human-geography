import archivedUnit3b from '../preserved/unit3b/retired-review.json';
import unit3a from '../data/unit3a.json';
import unit3b from '../data/unit3b.json';
import unit4 from '../data/unit4.json';
import unit2 from '../data/unit2.json';
import unit1 from '../data/unit1.json';
import archivedUnit3a from '../preserved/unit3a/bank-v1.json';
import archivedUnit2 from '../preserved/unit2/bank-v1.json';
import archivedUnit1 from '../preserved/unit1/bank-v18.json';
export type ConceptLesson={id:string;title:string;rule:string;example:string;mixUp:string;practicePrompt:string;practiceAnswer:string};
export type Question = {id:string;topic:string;prompt:string;studyPrompt?:string;reviewPriority?:boolean;choices:string[];answer:number;hint:string;explanation:string;sourceLabel:string;sourceUrl:string;graphic?:string;visual?:any;skill?:string;math?:boolean;concept?:number;difficulty?:1|2|3;nudge?:string;sectionId?:string;focus?:string;learning?:ConceptLesson};
export const UNIT3A_QUESTION_BANK = unit3a as Question[];
export const UNIT3B_QUESTION_BANK = unit3b as Question[];
export const UNIT2_QUESTION_BANK = unit2 as Question[];
export const UNIT1_QUESTION_BANK = unit1 as Question[];
export const LEGACY_UNIT2_QUESTION_BANK = archivedUnit2 as Question[];
// To add a course, import its bank and add a registry object here.
export const COURSES = [
 {id:'unit1',code:'UNIT 1',title:'Thinking Geographically',description:'Use maps and spatial thinking to understand patterns and places.',color:'amber',icon:'Compass',revision:'class-v19',provenance:'class-slides',scopeNote:'From your class slides',bank:UNIT1_QUESTION_BANK,topics:['Maps & geographic data','Spatial concepts','People & environment','Scale & regions']},
 {id:'unit2',code:'UNIT 2',title:'Population & Migration',description:'Learn how populations change and why people move.',color:'teal',icon:'Globe2',revision:'concepts-v18',provenance:'class-slides',scopeNote:'From your class slides',bank:UNIT2_QUESTION_BANK,topics:['DTM & population pyramids','CBR, CDR & NIR','Dependency & population policy','Migration patterns & theories']},
 {id:'unit3a',code:'UNIT 3A',title:'Culture & Language',description:'Connect culture, diffusion, and language to patterns across places.',color:'violet',icon:'Languages',revision:'concepts-v18',provenance:'class-slides',scopeNote:'From your class slides',bank:UNIT3A_QUESTION_BANK,topics:['Folk & popular culture','Diffusion & landscapes','Language families','Dialects & preservation']},
 {id:'unit3b',code:'UNIT 3B',title:'Religion & Ethnicity',description:'Understand religious and ethnic patterns through vocabulary, maps, and short examples.',color:'blue',icon:'Landmark',revision:'class-3b-review-v3',provenance:'class-slides',scopeNote:'From your Blooket and classroom review',bank:UNIT3B_QUESTION_BANK,topics:['Religion & diffusion','Sacred places','Ethnicity & migration','Identity, borders & conflict']},
 {id:'unit4',code:'UNIT 4',title:'Political Geography',description:'Study sovereignty, boundaries, government, and cooperation with practice from your Chapter 8 slides.',color:'teal',icon:'Landmark',revision:'class-4-v1',provenance:'class-slides',scopeNote:'From your Chapter 8 class slides',bank:unit4 as Question[],topics:['States & territorial claims','Nations & colonialism','Government & cooperation','Boundaries & elections']},
];
export const courseMeta=()=>COURSES.map(({bank,...c})=>({...c,count:bank.length}));
// Old session and bookmark snapshots remain usable. Archived questions never enter new quizzes.
export function findQuestion(moduleId:string,id:string):Question|undefined{return COURSES.find(c=>c.id===moduleId)?.bank.find(q=>q.id===id)||(moduleId==='unit3b'?(archivedUnit3b as Question[]).find(q=>q.id===id):moduleId==='unit3a'?(archivedUnit3a as Question[]).find(q=>q.id===id):moduleId==='unit2'?LEGACY_UNIT2_QUESTION_BANK.find(q=>q.id===id):moduleId==='unit1'?(archivedUnit1 as Question[]).find(q=>q.id===id):undefined);}
export function courseForQuestion(id:string){return COURSES.find(course=>findQuestion(course.id,id))?.id;}
export function shuffled<T>(items:T[]):T[]{const out=[...items];for(let i=out.length-1;i>0;i--){const j=crypto.getRandomValues(new Uint32Array(1))[0]%(i+1);[out[i],out[j]]=[out[j],out[i]];}return out;}
export function pickCoreQuestions(bank:Question[],count:number,seen:string[]=[]){
 const prior=new Set(seen),allowedMath=new Set(shuffled(bank.filter(q=>q.math)).sort((a,b)=>Number(prior.has(a.id))-Number(prior.has(b.id))).slice(0,Math.floor(count/30)).map(q=>q.id));
 bank=bank.filter(q=>!q.math||allowedMath.has(q.id));
 const priority=(a:Question,b:Question)=>Number(!!b.reviewPriority)-Number(!!a.reviewPriority)||Number(prior.has(a.id))-Number(prior.has(b.id));
 const sections=[...new Set(bank.map(q=>q.sectionId))];
 if(count<sections.length)return shuffled(bank).sort(priority).slice(0,count);
 const pools=shuffled(sections).map(id=>({id,items:shuffled(bank.filter(q=>q.sectionId===id)).sort(priority),quota:0,target:count*bank.filter(q=>q.sectionId===id).length/bank.length}));
 for(const p of pools)p.quota=Math.max(1,Math.floor(p.target));
 while(pools.reduce((n,p)=>n+p.quota,0)<count){const p=[...pools].filter(p=>p.quota<p.items.length).sort((a,b)=>(b.target-b.quota)-(a.target-a.quota))[0];if(!p)break;p.quota++;}
 while(pools.reduce((n,p)=>n+p.quota,0)>count){const p=[...pools].filter(p=>p.quota>1).sort((a,b)=>(b.quota-b.target)-(a.quota-a.target))[0];if(!p)break;p.quota--;}
 return shuffled(pools.flatMap(p=>p.items.slice(0,p.quota)));
}
export function pickQuestions(moduleId:string,count:number,seen:string[]=[]){
 const course=COURSES.find(c=>c.id===moduleId);if(!course)throw Error('Unknown course');
 const maxCount=Math.min(100,course.bank.length);
 if(!Number.isInteger(count)||count<1||count>maxCount)throw Error(`Choose 1–${maxCount} questions`);
 if(course.bank.every(q=>q.sectionId))return pickCoreQuestions(course.bank,count,seen);
 const prior=new Set(seen),pool=shuffled(course.bank).sort((a,b)=>Number(prior.has(a.id))-Number(prior.has(b.id)));
 const chosen:Question[]=[];const concepts=new Set<number>();let math=0;
 for(const q of pool){if(q.math&&math>=Math.floor(count/30))continue;if(q.concept&&concepts.has(q.concept))continue;chosen.push(q);if(q.concept)concepts.add(q.concept);if(q.math)math++;if(chosen.length===count)break;}
 return shuffled(chosen);
}
