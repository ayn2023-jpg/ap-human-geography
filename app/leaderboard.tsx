'use client';

import {useEffect,useRef,useState} from 'react';
import {ArrowDown,ArrowRight,BookOpen,ChevronDown,Clock3,RotateCcw,Search,ShieldCheck,Target,Trophy} from 'lucide-react';
import {type BoardCount,FULL_CHALLENGE_QUESTION_COUNT,LEADERBOARD_QUESTION_COUNT,LEADERBOARD_TIME_MINUTES} from '../lib/leaderboard-rules';
import Avatar from './avatar';
import {courseIcon} from './course-icon';
import './leaderboard-redesign.css';

type Mode='learn'|'exam';
type Course={id:string;code:string;title:string;color:string;icon:string;count:number};
type BoardRow={rank:number;name:string;avatar:number;photoUrl?:string|null;mode:Mode;correct:number;elapsedMs:number;isYou:boolean|number};
type BoardData={moduleId:string;questionCount:BoardCount;totalEntries:number;rows:BoardRow[];myEntry:BoardRow|null};
type Props={courses:Course[];selectedUnit:string;onSelectUnit:(id:string)=>void;count:BoardCount;onSelectCount:(count:BoardCount)=>void;onStart:(course:Course,mode:Mode,count:BoardCount)=>void};

const modes=[{id:'all',label:'All'},{id:'learn',label:'Study'},{id:'exam',label:'Test'}] as const;
const score=(correct:number,total:number)=>Math.round(correct/total*100)+'%';
const duration=(ms:number)=>`${Math.floor(ms/60000)}:${String(Math.floor(ms/1000)%60).padStart(2,'0')}`;

function Standings({board,size,title}:{board:BoardData;size:BoardCount;title:string}){
 const [search,setSearch]=useState('');
 const [mode,setMode]=useState<(typeof modes)[number]['id']>('all');
 const ownRow=useRef<HTMLTableRowElement>(null);
 if(!board.rows.length)
  return <div className="atlas-rank-empty"><Trophy aria-hidden="true" size={24}/><h3>No ranked scores yet</h3><p>Complete a ranked Study or Test session to earn the first spot.</p></div>;

 const needle=search.trim().toLocaleLowerCase();
 const rows=board.rows.filter(row=>(mode==='all'||row.mode===mode)&&row.name.toLocaleLowerCase().includes(needle));
 const filtered=!!needle||mode!=='all';
 return <>
  <div className="atlas-rank-filters">
   <label className="atlas-rank-search">
    <Search size={17} aria-hidden="true"/>
    <input type="search" placeholder="Find a student" aria-label="Find a student in the standings" value={search} onChange={event=>setSearch(event.target.value)}/>
   </label>
   <div className="atlas-rank-segments" role="group" aria-label="Filter by quiz mode">
    {modes.map(item=><button type="button" key={item.id} aria-pressed={mode===item.id} onClick={()=>setMode(item.id)}>{item.label}</button>)}
   </div>
   {rows.some(row=>row.isYou)&&<button type="button" className="atlas-rank-link" onClick={()=>ownRow.current?.focus()}><ArrowDown size={16} aria-hidden="true"/>My row</button>}
  </div>
  <p className="sr-only" role="status">{filtered?`${rows.length} matching ${rows.length===1?'student':'students'}`:`${rows.length} students in the standings`}</p>
  {!rows.length?<div className="atlas-rank-empty">
   <Search aria-hidden="true" size={24}/><h3>No matching students</h3>
   <button type="button" className="atlas-rank-control" onClick={()=>{setMode('all');setSearch('');}}>Clear filters</button>
  </div>:<table className="atlas-rank-table">
   <caption className="sr-only">{title} standings for the {size}-question challenge</caption>
   <thead><tr>
    <th scope="col">Rank</th><th scope="col">Student</th><th scope="col" className="atlas-rank-mode-col">Mode</th>
    <th scope="col" className="atlas-rank-numeric">Score</th><th scope="col" className="atlas-rank-numeric atlas-rank-time-col">Time</th>
   </tr></thead>
   <tbody>{rows.map(row=>{
    const modeLabel=row.mode==='exam'?'Test':'Study';
    return <tr key={row.rank} data-own-row={row.isYou?'true':undefined} tabIndex={row.isYou?-1:undefined} ref={row.isYou?ownRow:undefined}>
     <td className="atlas-rank-place">{row.rank}</td>
     <td><div className="atlas-rank-student">
      <Avatar avatar={row.avatar} photoUrl={row.photoUrl} className="atlas-rank-avatar"/>
      <div><strong>{row.name}{!!row.isYou&&<span className="atlas-rank-you">You</span>}</strong><small className="atlas-rank-mobile">{modeLabel}</small></div>
     </div></td>
     <td className="atlas-rank-mode-col">{modeLabel}</td>
     <td className="atlas-rank-numeric"><strong>{score(row.correct,size)}</strong>
      <small>{row.correct}/{size} correct</small>
      <small className="atlas-rank-mobile">{duration(row.elapsedMs)} elapsed</small>
     </td>
     <td className="atlas-rank-numeric atlas-rank-time-col">{duration(row.elapsedMs)}</td>
    </tr>;
   })}</tbody>
  </table>}
  {board.totalEntries>board.rows.length&&<p className="atlas-rank-list-note">The top {board.rows.length} of {board.totalEntries} students are available to browse.</p>}
 </>;
}

export default function Leaderboard({courses,selectedUnit,onSelectUnit,count,onSelectCount,onStart}:Props){
 const [boards,setBoards]=useState<Record<string,BoardData>>({});
 const [settled,setSettled]=useState<{key:string;revision:number;error?:string}>();
 const [revision,setRevision]=useState(0);
 const course=courses.find(item=>item.id===selectedUnit)??courses[0];
 const courseId=course?.id;
 const fullAvailable=(course?.count??0)>=FULL_CHALLENGE_QUESTION_COUNT;
 const size=fullAvailable?count:LEADERBOARD_QUESTION_COUNT;
 const timed=size===LEADERBOARD_QUESTION_COUNT;
 const boardKey=`${courseId}:${size}`;
 const active=boards[boardKey];
 const loading=settled?.key!==boardKey||settled.revision!==revision;
 const error=loading?undefined:settled.error;
 const myEntry=active?.myEntry;

 useEffect(()=>{
  if(!courseId)return;
  const controller=new AbortController();
  async function fetchBoard(unit:string){
   try{
    const response=await fetch('/api/leaderboard?'+new URLSearchParams({unit,count:String(size)}),{
     credentials:'same-origin',cache:'no-store',signal:controller.signal,
    });
    const data=await response.json() as BoardData|{error?:string}|null;
    if(!response.ok){
     const message=data&&'error' in data?data.error:null;
     throw new Error(message||'Could not load this leaderboard.');
    }
    if(!data||!('rows' in data)||!Array.isArray(data.rows)||data.moduleId!==unit||data.questionCount!==size)
     throw new Error('The leaderboard response was incomplete.');
    if(controller.signal.aborted)return;
    setBoards(previous=>({...previous,[boardKey]:data}));
    setSettled({key:boardKey,revision});
   }catch(problem){
    if(!controller.signal.aborted)setSettled({key:boardKey,revision,error:problem instanceof Error?problem.message:'Could not load this leaderboard.'});
   }
  }
  void fetchBoard(courseId);
  return()=>controller.abort();
 },[boardKey,courseId,revision,size]);

 if(!course)return null;
 const refresh=()=>setRevision(value=>value+1);
 return <section className="atlas-rank" aria-labelledby="atlas-rank-heading">
  <header className="atlas-rank-header">
   <span className="atlas-rank-header-icon"><Trophy size={23} aria-hidden="true"/></span>
   <div><h1 id="atlas-rank-heading">Leaderboards</h1><p>Compare the best score from each student, by unit.</p></div>
  </header>

  <div className="atlas-rank-tabs" role="tablist" aria-label="Unit leaderboards">
   {courses.map((item,index)=>{
    const Icon=courseIcon(item.icon);
    const selected=course.id===item.id;
    return <button type="button" key={item.id} role="tab" id={'rank-unit-'+item.id} tabIndex={selected?0:-1}
     aria-label={item.code+' '+item.title} aria-selected={selected} aria-controls="atlas-rank-unit"
     onClick={()=>onSelectUnit(item.id)} onKeyDown={event=>{
      const next=event.key==='ArrowRight'?(index+1)%courses.length:event.key==='ArrowLeft'?(index-1+courses.length)%courses.length:event.key==='Home'?0:event.key==='End'?courses.length-1:null;
      if(next===null)return;
      event.preventDefault();
      onSelectUnit(courses[next].id);
      document.getElementById('rank-unit-'+courses[next].id)?.focus();
     }}>
     <span className={'atlas-rank-unit-icon course-tone '+item.color}><Icon size={17} aria-hidden="true"/></span>
     <span>{item.code.replace('UNIT','Unit')}</span>
    </button>;
   })}
  </div>

  <div id="atlas-rank-unit" className="atlas-rank-unit" role="tabpanel" aria-labelledby={'rank-unit-'+course.id}>
   <section className="atlas-rank-overview" aria-labelledby="atlas-rank-course">
    <div className="atlas-rank-challenge">
     <h2 id="atlas-rank-course">{course.title}</h2>
     <div className="atlas-rank-segments atlas-rank-format" role="group" aria-label="Challenge format">
      <button type="button" aria-pressed={timed} onClick={()=>onSelectCount(LEADERBOARD_QUESTION_COUNT)}>50 questions</button>
      {fullAvailable&&<button type="button" aria-pressed={!timed} onClick={()=>onSelectCount(FULL_CHALLENGE_QUESTION_COUNT)}>100 questions</button>}
     </div>
     <p className="atlas-rank-limit"><Clock3 size={15} aria-hidden="true"/>{timed?`${LEADERBOARD_TIME_MINUTES}-minute time limit`:'Untimed challenge'}</p>
     <div className="atlas-rank-start">
      <button type="button" className="atlas-rank-control atlas-rank-primary" onClick={()=>onStart(course,'learn',size)}><BookOpen size={17} aria-hidden="true"/>Start Study<ArrowRight size={16} aria-hidden="true"/></button>
      <button type="button" className="atlas-rank-control" onClick={()=>onStart(course,'exam',size)}><Target size={17} aria-hidden="true"/>Start Test</button>
     </div>
    </div>
    <div className="atlas-rank-personal">
     <h3>Your standing</h3>
     <dl>
      <div><dt>Rank</dt><dd>{myEntry?'#'+myEntry.rank:'—'}</dd></div>
      <div><dt>Best score</dt><dd>{myEntry?score(myEntry.correct,size):'—'}</dd></div>
     </dl>
     <p>{myEntry?`${myEntry.correct}/${size} correct · ${duration(myEntry.elapsedMs)} elapsed`:active?'Complete a ranked session to see your standing.':loading?'Loading your standing…':'Your standing is unavailable.'}</p>
    </div>
   </section>

   <section className="atlas-rank-standings" aria-labelledby="atlas-rank-list" aria-busy={loading&&!active}>
    <header className="atlas-rank-list-header">
     <div><h2 id="atlas-rank-list">Standings</h2>{active&&<p>{active.totalEntries} ranked {active.totalEntries===1?'student':'students'}</p>}</div>
     <button type="button" className="atlas-rank-link" disabled={loading} onClick={refresh}><RotateCcw size={16} aria-hidden="true"/>{loading?'Refreshing…':'Refresh'}</button>
    </header>
    {error&&<div className="atlas-rank-error" role="alert"><p>{error}</p><button type="button" className="atlas-rank-link" onClick={refresh}>Try again</button></div>}
    {active?<Standings key={boardKey} board={active} title={course.title} size={size}/>
     :loading&&<div className="atlas-rank-empty" role="status">Loading standings…</div>}
   </section>

   <details className="atlas-rank-rules">
    <summary><ShieldCheck size={18} aria-hidden="true"/>How ranking works<ChevronDown size={16} aria-hidden="true"/></summary>
    <div>
     <p>Finish all {size} questions in Study or Test mode to qualify. Hints and explanations are available in Study mode. {timed?'The timer keeps running if you leave.':'Take as long as you need.'}</p>
     <p>Your highest score counts. {timed?'The faster total time breaks score ties.':'Tied scores are listed in completion order.'}</p>
     <p>The board shows your display name, avatar, mode, score, and elapsed time.</p>
    </div>
   </details>
  </div>
 </section>;
}
