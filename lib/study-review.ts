// Shared analysis contains no external requests and never invents subject content.
export type ReviewItem={id:string;topic:string;prompt:string;choices:string[];correct?:number;selected:number|null;hintRevealed?:boolean;aiAssisted?:boolean;coachUsed?:boolean;nudge?:string;explanation?:string;sourceLabel?:string;sourceUrl?:string;learning?:{id:string;title:string;rule:string;example:string;mixUp:string;practicePrompt:string;practiceAnswer:string}};
export type ReviewFocus={id:string;title:string;seen:number;missed:number;assisted:number;question:ReviewItem};
export function reviewFocus(items:ReviewItem[],limit=3):ReviewFocus[]{
 const groups=new Map<string,ReviewFocus>();
 for(const q of items){
  if(q.correct===undefined)continue;
  const id=q.learning?.id||q.topic,missed=q.selected!==q.correct,assisted=!!q.hintRevealed||!!q.nudge||!!q.aiAssisted||!!q.coachUsed;
  let g=groups.get(id);
  if(!g){g={id,title:q.learning?.title||q.topic,seen:0,missed:0,assisted:0,question:q};groups.set(id,g);}
  g.seen++;g.missed+=Number(missed);g.assisted+=Number(assisted);
  if(missed&&g.question.selected===g.question.correct)g.question=q;
 }
 return [...groups.values()].sort((a,b)=>b.missed-a.missed||b.assisted-a.assisted||a.title.localeCompare(b.title)).slice(0,Math.max(0,Math.min(3,limit)));
}
