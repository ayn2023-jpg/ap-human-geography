// Source-grounded practice. No answer text or outside model is used to make nudges.
export type Difficulty=1|2|3;
export const DIFFICULTY_LABELS={1:'Recall',2:'Apply',3:'Connect'};
export type AdaptiveState={version:1;target:Difficulty;start:Difficulty;answered:number;correct:number;lastCorrect:boolean|null;lastSection?:string;fromHistory:boolean};
type AdaptiveQuestion={id:string;difficulty?:number;sectionId?:string;nudge?:string;math?:boolean;visual?:{type?:string}};
export function difficultyOf(q:AdaptiveQuestion):Difficulty{return q.difficulty===1||q.difficulty===3?q.difficulty:2;}
export function initialAdaptive(recent:boolean[]=[]):AdaptiveState{
 const values=recent.slice(0,30),accuracy=values.filter(Boolean).length/values.length;
 const start:Difficulty=values.length<5?2:accuracy>=.8?3:accuracy<.5?1:2;
 return {version:1,target:start,start,answered:0,correct:0,lastCorrect:null,fromHistory:values.length>=5};
}
// Reorder only the unanswered suffix of an already balanced session. The selected
// question set, total difficulty mix, topic coverage and math cap stay unchanged.
export function arrangeNext<T extends AdaptiveQuestion>(items:T[],from:number,target:Difficulty,preferSection?:string):T[]{
 const out=[...items];if(from>=out.length)return out;
 let best=from,bestScore=Infinity;
 for(let i=from;i<out.length;i++){
  const score=Math.abs(difficultyOf(out[i])-target)*10+(preferSection&&out[i].sectionId!==preferSection?1:0);
  if(score<bestScore){best=i;bestScore=score;}
 }
 [out[from],out[best]]=[out[best],out[from]];return out;
}
export function advanceAdaptive(state:AdaptiveState,q:AdaptiveQuestion,correct:boolean):AdaptiveState{
 return {...state,target:Math.max(1,Math.min(3,difficultyOf(q)+(correct?1:-1))) as Difficulty,answered:state.answered+1,correct:state.correct+Number(correct),lastCorrect:correct,lastSection:q.sectionId};
}
export function generateNudge(q:AdaptiveQuestion,context?:Pick<AdaptiveState,'lastCorrect'|'lastSection'>):string{
 // The reviewed bank contains the question-specific clue. Old sessions receive
 // a neutral strategy, never their answer or full explanation as a fallback.
 const clue=q.nudge|| (q.math?'Identify the quantities and their units before choosing an operation.':q.visual?'Read the labels first, then describe the pattern before comparing choices.':'Find the key detail in the scenario, then compare how each choice accounts for it.');
 return context?.lastCorrect===false&&context.lastSection===q.sectionId?'Take one detail at a time. '+clue:clue;
}
