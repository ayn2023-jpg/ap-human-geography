export function authorCourse(){
 const SECTIONS=[],QUESTIONS=[],LESSONS=[];let current;
 function section(id,title,deck,objectiveSlide,takeaway,concepts){current={id,title,deck,objectiveSlide,takeaway,concepts};SECTIONS.push(current);}
 function q(slides,focus,coach,prompt,choices,hint,explanation,visual,math=false){if(!current)throw Error('Choose a section first');QUESTIONS.push({sectionId:current.id,topic:current.title,deck:current.deck,slides,focus,coach,prompt,choices,hint,explanation,...(visual?{visual}:{}),math});}
 function lesson(id,title,rule,example,mixUp,practicePrompt,practiceAnswer){LESSONS.push({id,title,rule,example,mixUp,practicePrompt,practiceAnswer});}
 return {SECTIONS,QUESTIONS,LESSONS,section,q,lesson};
}
