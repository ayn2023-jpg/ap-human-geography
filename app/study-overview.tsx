'use client';

import {useState} from 'react';
import {BookOpen,Bookmark,ChartNoAxesColumn,Clock3,Target,Trophy} from 'lucide-react';
import {courseIcon} from './course-icon';

type Course = {
 id:string; code:string; title:string; count:number; icon:string; color:string;
 description:string; scopeNote:string; topics:string[];
};
type Attempt = {
 id:string; moduleId:string; mode:string; completedAt:string|number;
 elapsedMs:number; correct:number; total:number;
};
type Props = {
 courses:Course[];
 attempts:Attempt[];
 totals:{correct:number;total:number;attempts:number};
 savedCount:number;
 lastStudyCourse?:Course;
 active?:{moduleId:string};
 statsFor:(id:string)=>{attempts:number;avg:number};
 onSaved:()=>void;
 onResume:()=>void;
 onQuit:()=>void;
 onSetup:(course:Course,count?:number)=>void;
 onLeaderboard:(id:string)=>void;
 onAttempt:(id:string)=>void;
 busy:boolean;
};
function accuracy(correct:number,total:number){return total?Math.round(correct/total*100)+'%':'—';}

export default function StudyOverview({
 courses,attempts,totals,savedCount,lastStudyCourse,active,statsFor,onSaved,onResume,
 onQuit,onSetup,onLeaderboard,onAttempt,busy
}:Props){
 const [activityUnit,setActivityUnit]=useState('all');
 const activeCourse=courses.find(course=>course.id===active?.moduleId);
 const recent=attempts.filter(attempt=>activityUnit==='all'||attempt.moduleId===activityUnit).slice(0,5);
 return <section className="overview-page atlas-overview" aria-labelledby="overview-heading">
  <header className="atlas-page-heading">
   <div><h1 id="overview-heading">Study Overview</h1><p>AP Human Geography</p></div>
   {lastStudyCourse&&<a className="btn secondary" href={'/tools?unit='+lastStudyCourse.id}><BookOpen size={17}/>Continue flashcards</a>}
  </header>

  <section className="atlas-overview-progress" aria-label="Your progress">
   <div><Target size={18}/><span>Overall accuracy</span><strong>{accuracy(totals.correct,totals.total)}</strong><small>{totals.correct} of {totals.total} correct</small></div>
   <div><ChartNoAxesColumn size={18}/><span>Sessions completed</span><strong>{totals.attempts}</strong><small>Across all units</small></div>
   <button type="button" onClick={onSaved}><Bookmark size={18}/><span>Saved for Later</span><strong>{savedCount}</strong><small>Open saved questions</small></button>
  </section>
  {active&&<section className="atlas-resume" aria-label="Session in progress">
   <span className="atlas-resume-icon"><Clock3 size={20}/></span>
   <div><h2>Session in progress</h2><p>{activeCourse?.title??'AP Human Geography'}</p></div>
   <div className="atlas-resume-actions">
    <button type="button" className="btn quiet" disabled={busy} onClick={onQuit}>Quit</button>
    <button type="button" className="btn primary" disabled={busy} onClick={onResume}>Resume quiz</button>
   </div>
  </section>}

  <div className="atlas-overview-grid">
   <section aria-labelledby="courses-heading">
    <div className="atlas-section-heading"><h2 id="courses-heading">Your courses</h2><span>{courses.length} units</span></div>
    <div className="atlas-course-list">
     {courses.map(course=>{
      const Icon=courseIcon(course.icon),stats=statsFor(course.id);
      return <article className="atlas-course-row" key={course.id}>
       <span className={'atlas-course-glyph course-tone '+course.color}><Icon size={22}/></span>
       <div className="atlas-course-main">
        <p className="atlas-course-meta">{course.code.toLowerCase().replace('unit','Unit')} <span aria-hidden="true">·</span> {course.count} questions</p>
        <h3>{course.title}</h3>
        <p className="atlas-course-description">{course.description}</p>
        {stats.attempts>0&&<p className="atlas-course-stat">{stats.avg}% average <span aria-hidden="true">·</span> {stats.attempts} {stats.attempts===1?'attempt':'attempts'}</p>}
        <details className="atlas-course-details">
         <summary>Course details</summary>
         <p>{course.scopeNote}</p>
         <ul>{course.topics.map(topic=><li key={topic}>{topic}</li>)}</ul>
         <button type="button" onClick={()=>onLeaderboard(course.id)}><Trophy size={15}/>Unit leaderboard</button>
        </details>
       </div>
       <div className="atlas-course-actions">
        <button type="button" className="btn primary" onClick={()=>onSetup(course)}>Practice</button>
        <a className="btn quiet" href={'/tools?unit='+course.id}>Study Tools</a>
       </div>
      </article>;
     })}
    </div>
   </section>

   <aside className="atlas-overview-aside" aria-label="Study shortcuts and activity">
    {courses.length>0&&<section className="atlas-side-card">
     <h2>Quick practice</h2><p>Set up a 10-question session.</p>
     <div className="atlas-quick-courses">
      {courses.map(course=><button type="button" key={course.id} aria-label={'Quick practice for '+course.code} onClick={()=>onSetup(course,10)}>{course.code.toLowerCase().replace('unit','Unit')}</button>)}
     </div>
    </section>}
    <section className="atlas-side-card atlas-recent">
     <h2>Recent sessions</h2>
     {attempts.length>0&&<label><span className="sr-only">Filter recent sessions by unit</span><select value={activityUnit} onChange={event=>setActivityUnit(event.target.value)}>
      <option value="all">All units</option>
      {courses.map(course=><option key={course.id} value={course.id}>{course.code.toLowerCase().replace('unit','Unit')}</option>)}
     </select></label>}
     {recent.length>0?<ul>{recent.map(attempt=>{
      const course=courses.find(item=>item.id===attempt.moduleId);
      const date=new Date(attempt.completedAt);
      return <li key={attempt.id}><button type="button" disabled={busy} onClick={()=>onAttempt(attempt.id)}>
       <span><b>{course?.title??'Practice quiz'}</b><small>{attempt.mode==='exam'?'Test':'Study'} · {date.toLocaleDateString(undefined,{month:'short',day:'numeric'})}</small></span>
       <strong>{accuracy(attempt.correct,attempt.total)}</strong>
      </button></li>;
     })}</ul>:<p>{attempts.length?'No recent sessions for this unit.':'Your completed quizzes will appear here.'}</p>}
    </section>
   </aside>
  </div>
 </section>;
}
