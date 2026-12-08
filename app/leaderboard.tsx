'use client';
import {useEffect,useRef,useState} from 'react';
import {ArrowRight,BookOpen,Check,ChevronRight,Clock3,LoaderCircle,Medal,RotateCcw,ShieldCheck,Target,Trophy,Users} from 'lucide-react';
import {LEADERBOARD_QUESTION_COUNT} from '../lib/leaderboard-rules';
import Avatar from './avatar';
import {courseIcon} from './course-icon';
const duration=(ms:number)=>`${Math.floor(ms/60000)}:${String(Math.floor(ms/1000)%60).padStart(2,'0')}`;
type Props={courses:any[];selectedUnit:string;onSelectUnit:(id:string)=>void;onStart:(course:any,mode:string)=>void};
export default function Leaderboard({courses,selectedUnit,onSelectUnit,onStart}:Props){
 const [board,setBoard]=useState<any>(null),[loading,setLoading]=useState(true),[error,setError]=useState(''),[revision,setRevision]=useState(0);
 const request=useRef(0);
 const course=courses.find(c=>c.id===selectedUnit)||courses[0];
 useEffect(()=>{
  if(!course)return;
  const controller=new AbortController(),token=++request.current;
  setLoading(true);setError('');
  fetch('/api/leaderboard?unit='+encodeURIComponent(course.id),{credentials:'same-origin',cache:'no-store',signal:controller.signal})
   .then(async r=>{const body:any=await r.json();if(!r.ok)throw Error(body.error||'Could not load this leaderboard.');return body;})
   .then(data=>{if(token===request.current)setBoard(data);})
   .catch(e=>{if(!controller.signal.aborted&&token===request.current)setError(e.message);})
   .finally(()=>{if(!controller.signal.aborted&&token===request.current)setLoading(false);});
  return()=>controller.abort();
 },[course?.id,revision]);
 if(!course)return null;
 const active=board?.moduleId===course.id?board:null,rows=active?.rows||[],mine=active?.myEntry;
 const pending=loading||!active&&!error;
 const start=(mode:string)=>onStart(course,mode);
 return <section className="leaderboard-page page-enter">
  <div className="page-title"><div><h1>Leaderboards</h1><p>Compare your best 50-question Study or Test sessions, by unit.</p></div><div className="leader-cup"><Trophy size={38}/></div></div>
  <div className="board-course-tabs" role="tablist" aria-label="Quiz leaderboards">
   {courses.map((c,index)=>{const Icon=courseIcon(c.icon);return <button key={c.id} role="tab" id={'board-tab-'+c.id} tabIndex={course.id===c.id?0:-1} aria-selected={course.id===c.id} aria-controls="course-leaderboard" className={`${c.color} ${course.id===c.id?'selected':''}`} onClick={()=>onSelectUnit(c.id)} onKeyDown={e=>{const next=e.key==='ArrowRight'?(index+1)%courses.length:e.key==='ArrowLeft'?(index-1+courses.length)%courses.length:e.key==='Home'?0:e.key==='End'?courses.length-1:null;if(next!==null){e.preventDefault();onSelectUnit(courses[next].id);document.getElementById('board-tab-'+courses[next].id)?.focus();}}}><span className="board-tab-icon"><Icon size={21}/></span><span><small>{c.code}</small><b>{c.title}</b></span><ChevronRight size={17}/></button>;})}
  </div>
  <div id="course-leaderboard" role="tabpanel" aria-labelledby={'board-tab-'+course.id}>
   <section className={'board-hero '+course.color}>
    <div className="board-hero-copy"><span className="eyebrow"><Trophy size={14}/>{course.code} LEADERBOARD</span><h2>{course.title}</h2><p>Complete <b>50 questions</b> in <b>Study or Test</b>. Build your best score, then see where you stand.</p><div className="board-hero-chips"><span><Check size={13}/>Study hints allowed</span><span><Users size={13}/>Best result per student</span><span><Clock3 size={13}/>Time breaks score ties</span></div></div>
    <button className="btn primary board-start" onClick={()=>start('learn')}>Start 50-question challenge<ArrowRight size={17}/></button>
   </section>
   <div className="board-metrics"><div><span><Users size={16}/>On this board</span><strong>{pending?'—':active?.totalEntries||0}<small>{active?.totalEntries===1?'student':'students'}</small></strong></div><div><span><Medal size={16}/>Your rank</span><strong>{pending?'—':mine?'#'+mine.rank:'—'}<small>{mine?'personal best':'ready when you are'}</small></strong></div><div><span><Target size={16}/>Your best score</span><strong>{pending?'—':mine?Math.round(mine.correct/LEADERBOARD_QUESTION_COUNT*100)+'%':'—'}<small>{mine?`${mine.correct}/50 · ${duration(mine.elapsedMs)}`:'complete a 50-question session'}</small></strong></div></div>
   <div className="board-list-heading"><div><h2>The standings</h2><span>{course.code} ONLY · {LEADERBOARD_QUESTION_COUNT} QUESTIONS · STUDY + TEST</span></div><button className="btn quiet" disabled={loading} onClick={()=>setRevision(n=>n+1)}><RotateCcw size={15} className={loading?'spin':''}/>Refresh</button></div>
   {error?<div className="board-error" role="alert"><p>{error}</p><button className="btn secondary" onClick={()=>setRevision(n=>n+1)}>Try again<RotateCcw size={15}/></button></div>:pending?<div className="board-loading" role="status"><LoaderCircle className="spin" size={22}/><p>Loading {course.code} standings…</p></div>:rows.length?<>
    <div className="board-podium">{rows.slice(0,3).map((r:any)=><article key={r.rank} className={'podium-card position-'+r.rank+(r.isYou?' is-you':'')}><span className="podium-position"><Medal size={15}/>#{r.rank}</span><Avatar avatar={r.avatar} photoUrl={r.photoUrl}/><b>{r.name}{!!r.isYou&&<small>You</small>}</b><strong>{Math.round(r.correct/50*100)}<small>%</small></strong><span className="podium-time">{r.mode==='exam'?'Test':'Study'} · {duration(r.elapsedMs)}</span></article>)}</div>
    <div className="leader-table table-scroll"><table><caption className="sr-only">{course.title} leaderboard. Study and Test results from complete 50-question sessions with a 60-minute time limit.</caption><thead><tr><th scope="col">RANK</th><th scope="col">STUDENT</th><th scope="col">MODE</th><th scope="col">SCORE</th><th scope="col">TIME</th></tr></thead><tbody>{rows.map((r:any)=><tr key={r.rank} className={r.isYou?'your-row':''}><td className={'rank rank-'+(r.rank-1)}>{String(r.rank).padStart(2,'0')}</td><td><div className="leader-name"><Avatar avatar={r.avatar} photoUrl={r.photoUrl}/><b>{r.name}{!!r.isYou&&<span className="you-label">YOU</span>}</b></div></td><td><span className={'mode-pill '+(r.mode==='exam'?'test':'study')}>{r.mode==='exam'?<Target size={12}/>:<BookOpen size={12}/>} {r.mode==='exam'?'Test':'Study'}</span></td><td><b>{Math.round(r.correct/50*100)}%</b><small>{r.correct}/50 correct</small></td><td><b>{duration(r.elapsedMs)}</b><small>{(r.elapsedMs/50000).toFixed(1)} sec / question</small></td></tr>)}</tbody></table></div>
    <p className="board-footnote">Showing {active.totalEntries===1?'1 student':`the top ${Math.min(active.totalEntries,100)} students`}. Each student appears once. Complete 50-question challenges qualify; other scores stay in personal history.</p>
   </>:<div className="board-empty"><div className="empty-medal"><Trophy size={33}/></div><span className="eyebrow">{course.code} · A FRESH START</span><h2>Set the first score.</h2><p>This quiz’s leaderboard is ready. Complete a 50-question challenge in either mode to earn a spot.</p><div className="button-row"><button className="btn primary" onClick={()=>start('learn')}><BookOpen size={17}/>50 questions · Study<ArrowRight size={16}/></button><button className="btn secondary" onClick={()=>start('exam')}><Target size={17}/>50 questions · Test</button></div></div>}
   <details className="board-rules"><summary><ShieldCheck size={17}/>How to qualify & how ranking works<ChevronRight size={16}/></summary><div><ol><li>Sign in and choose <b>50 questions</b> from this quiz. The <b>60-minute timer</b> is fixed and starts when you begin.</li><li>Use <b>Study or Test</b> mode. Study hints and explanations are allowed.</li><li>Answer all 50 before time runs out. Your final answer finishes the session automatically; leaving or refreshing does not pause the timer.</li></ol><p>Your highest score is your best result. Faster total time breaks a score tie. Each quiz has its own ranks; adding a course creates a separate board automatically.</p><p className="muted">Your chosen name, avatar, mode, score, and time are shown here. Your private bookmarks and study history stay private.</p></div></details>
  </div>
 </section>;
}
