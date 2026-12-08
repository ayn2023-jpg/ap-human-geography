import {BookOpen,ChevronRight,Lightbulb} from 'lucide-react';
import type {ConceptLesson} from '../lib/courses';

export default function ConceptCoach({lesson}:{lesson?:ConceptLesson}){
 if(!lesson)return null;
 return <details key={lesson.id} className="concept-coach"><summary><BookOpen size={17}/><span>Learn the idea<span>CONCEPT COACH · UNGRADED</span></span><ChevronRight size={17}/></summary><div className="coach-body"><h3>{lesson.title}</h3><p className="coach-rule">{lesson.rule}</p><div className="coach-example"><span>AN EXAMPLE</span><p>{lesson.example}</p></div><div className="coach-mixup"><Lightbulb size={16}/><p>{lesson.mixUp}</p></div><section className="coach-practice"><span>TRY ANOTHER EXAMPLE</span><p>{lesson.practicePrompt}</p><details><summary>Check your thinking<ChevronRight size={14}/></summary><p>{lesson.practiceAnswer}</p></details></section><p className="coach-note">This practice does not change your quiz score.</p></div></details>;
}
