import {ArrowLeft,ArrowUpRight,ChevronRight,Settings2} from 'lucide-react';
import {COURSES} from '../../lib/courses';
import {studyCollection} from '../../lib/study-content';
import {progressEpoch} from '../../lib/progress-reset';
import {query} from '../../lib/quiz-service';
import {getChatGPTUser} from '../chatgpt-auth';
import {courseIcon} from '../course-icon';
import {MusicButton} from '../study-music';
import PracticeTools from './practice-tools';
import './tools.css';

export const dynamic='force-dynamic';
export const metadata={title:'Study Tools · Atlas',description:'AP Human Geography flashcards, vocabulary, and a population calculator.'};

export default async function ToolsPage({searchParams}:{searchParams:Promise<{unit?:string}>}){
 const [{unit},user]=await Promise.all([searchParams,getChatGPTUser()]);
 const course=COURSES.find(candidate=>candidate.id===unit)??COURSES[0];
 const collection=studyCollection(course);
 const [epoch,saved]=user?await Promise.all([
  progressEpoch(),query('SELECT question_id AS id FROM bookmarks WHERE user_id=? AND module_id=?',user.userId,course.id)
 ]):[null,[]];
 const studyKey=user&&epoch?'atlas-study-place-v1:'+user.userId+':'+epoch.id:'atlas-study-place-v1:guest';
 return <main className="tools-page atlas-centered-page">
  <header className="tools-nav">
   <a className="btn quiet" href="/"><ArrowLeft size={17}/>Back to Atlas</a>
   <div className="tools-nav-actions"><MusicButton/><a href="/settings" className="btn quiet" aria-label="Settings"><Settings2 size={19}/></a></div>
  </header>
  <div className="tools-workspace">
   <aside className="tools-courses" aria-label="Courses">
    <p className="tools-rail-label">Courses</p>
    <nav aria-label="Study tools by unit" className="tools-units">
     {COURSES.map(item=>{const Icon=courseIcon(item.icon);return <a key={item.id} className={'course-tone '+item.color} href={'/tools?unit='+item.id} aria-current={item.id===course.id?'page':undefined} aria-label={item.code+' '+item.title}>
      <Icon size={18} aria-hidden="true"/><span><small>{item.code.replace('UNIT','Unit')}</small><span className="tool-unit-title">{item.title}</span></span>
     </a>;})}
    </nav>
   </aside>
   <div className="tools-main">
    <header className="tools-heading">
     <p>Study Tools / {course.code.replace('UNIT','Unit')}</p>
     <h1>{course.title}</h1>
    </header>
    <PracticeTools key={course.id} title={course.title} unit={course.id} studyKey={studyKey} questions={collection.questions}
     terms={collection.terms} savedIds={user?saved.map(row=>String(row.id)):undefined}/>
    {collection.curriculum&&<section className="tools-sources">
   <h2>Class review</h2>
   <p>{collection.curriculum.summary}</p>
   <details className="tools-review-topics"><summary>Topics to know<ChevronRight size={16}/></summary>
    <div className="tools-review-grid">{collection.curriculum.sections.map((section:{id:string;title:string;takeaway:string;concepts:string[];sourceUrl:string})=><article key={section.id}>
     <h3>{section.title}</h3><p>{section.takeaway}</p><ul>{section.concepts.map(concept=><li key={concept}>{concept}</li>)}</ul>
     <a className="source-link" href={section.sourceUrl} target="_blank" rel="noopener noreferrer">Class objective<ArrowUpRight size={13}/></a>
    </article>)}</div>
   </details>
   <ul>{collection.curriculum.sources.map((source:{title:string;url:string})=><li key={source.url}>
    <a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}<ArrowUpRight size={14}/></a>
   </li>)}</ul>
   {course.id==='unit2'&&<details className="tools-review-topics"><summary>Class diagrams<ChevronRight size={16}/></summary>
    <div className="tools-diagrams">{[['class-dtm.jpg','Demographic transition model'],['class-pyramids.jpg','Population pyramids'],['class-zelinsky.jpg','Zelinsky migration model']].map(([src,title])=><details key={src}><summary>{title}</summary><img loading="lazy" src={'/figures/'+src} alt={title+' from the class slides'}/></details>)}</div>
   </details>}
    </section>}
   </div>
  </div>
 </main>;
}
