// Reviewed content and study strategies, selected locally. No model/API calls.
import {reviewFocus,type ReviewItem} from './study-review';
export type CoachQuestion=ReviewItem&{coachClue?:string;math?:boolean;visual?:{type?:string}};
export type CoachKind='clue'|'step'|'simplify'|'compare';
export function coachHelp(q:CoachQuestion,kind:CoachKind){
 if(kind==='clue')return {text:q.coachClue||q.nudge||'Find the key detail in the question. Compare how each choice explains that detail.',check:'',checkAnswer:''};
 if(kind==='step')return {text:q.math?'Write down the quantities and their units. Decide what the question asks you to find before choosing an operation.':q.visual?'Read the title, labels and key first. Describe the pattern in your own words, then compare it with the choices.':'Pick out the key detail. Say what it tells you before comparing the choices. Set aside choices that do not match that detail.',check:'',checkAnswer:''};
 if(q.correct===undefined)throw Error('Check your answer before opening an explanation.');
 const lesson=q.learning;
 return {text:kind==='compare'?(lesson?.mixUp||q.explanation||'Compare the correct choice with the course explanation.'):(lesson?.rule?lesson.rule+'\n\n'+(q.explanation||''):q.explanation||''),check:lesson?.practicePrompt||'',checkAnswer:lesson?.practiceAnswer||''};
}
export function reviewAction(focus:{missed:number;assisted:number}){
 return focus.missed?'Read the rule, then explain the distinction in your own words. Try the recall prompt before checking.':focus.assisted?'Try the recall prompt without a clue this time. Check whether you can explain why it fits.':'Try a quick recall check. Explain the idea aloud before opening the answer.';
}
export function reviewCandidates<T extends {id:string;topic:string;learning?:{id:string};math?:boolean}>(bank:T[],items:ReviewItem[]){
 const priorities=new Set(reviewFocus(items).map(f=>f.id));
 return bank.filter(q=>!q.math&&priorities.has(q.learning?.id||q.topic));
}
export function sessionCoach(s:any,input:any){
 const kind=input.kind as CoachKind;
 if(!['clue','step','simplify','compare'].includes(kind))throw Error('Choose a study tool.');
 if(s.guest_id&&s.completed_at)throw Error('Sign in to review your sample.');
 if(s.mode!=='learn'&&!s.completed_at)throw Error('Study help is available after finishing Test mode.');
 const i=input.index,q=s.data.items[i];
 if(!Number.isInteger(i)||!q||q.id!==input.questionId)throw Error('Choose the question you are studying.');
 const selected=s.data.answers[i];
 if(kind==='clue'||kind==='step'){
  if(s.completed_at||selected!==undefined)throw Error('Ask for a clue before answering.');
  if((s.data.adaptive||s.guest_id)&&i!==Object.keys(s.data.answers).length)throw Error('Ask about your current question.');
 }else if(!s.completed_at&&selected===undefined)throw Error('Check your answer before opening an explanation.');
 return coachHelp({...q,coachClue:q.nudge,selected:selected??null,...(s.completed_at||selected!==undefined?{correct:q.answer}:{})},kind);
}
