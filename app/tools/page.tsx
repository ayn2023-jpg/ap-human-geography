import Link from 'next/link';
import {MusicButton} from '../study-music';
import {ArrowLeft,ArrowUpRight} from 'lucide-react';
import {COURSES} from '../../lib/courses';
import {studyCollection} from '../../lib/study-content';
import PracticeTools from './practice-tools';
import './tools.css';

export const metadata={title:'Study Tools · Atlas',description:'Free AP Human Geography flashcards, vocabulary, and a population calculator.'};

export default async function ToolsPage({searchParams}:{searchParams:Promise<{unit?:string}>}){
 const {unit}=await searchParams;
 const course=COURSES.find(candidate=>candidate.id===unit)??COURSES[0];
 const collection=studyCollection(course);
 return <main className="tools-page" data-unit-theme={unit&&COURSES.some(item=>item.id===unit)?course.id:undefined}>
  <header className="tools-nav"><Link className="btn quiet" href="/"><ArrowLeft size={17}/>Back to Atlas</Link><MusicButton/><strong>atlas<span>.</span></strong></header>
  <section className="tools-hero">
   <h1>Study Tools</h1>
   <p>Practice with flashcards, look up vocabulary, or work through population formulas. Anyone can use these tools.</p>
  </section>
  <nav aria-label="Study tools by unit" className="tools-units">
   {COURSES.map(item=><Link key={item.id} href={'/tools?unit='+item.id} aria-current={item.id===course.id?'page':undefined}><small>{item.code}</small>{item.title}</Link>)}
  </nav>
  <PracticeTools key={course.id} title={course.title} questions={collection.questions} terms={collection.terms}/>
  <section className="tools-sources">
   <h2>Class sources</h2>
   <ul>{collection.curriculum?.sources.map((source:{title:string;url:string})=><li key={source.url}>
    <a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}<ArrowUpRight size={14}/></a>
   </li>)}</ul>
  </section>
 </main>;
}
