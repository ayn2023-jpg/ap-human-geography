import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowLeft,BookOpen,CheckCircle2,Compass,Target,Trophy} from 'lucide-react';
import Avatar from '../../avatar';
import {getChatGPTUser} from '../../chatgpt-auth';
import {getPublicProfile} from '../../../lib/live-presence';
import {HttpError} from '../../../lib/quiz-service';

export const dynamic='force-dynamic';
export const metadata={title:'Atlas profile',robots:{index:false,follow:false}};

export default async function PublicProfilePage({params}:{params:Promise<{id:string}>}){
 const {id}=await params;
 const user=await getChatGPTUser();
 const profile=await getPublicProfile(id,user?.userId).catch(error=>{
  if(error instanceof HttpError&&error.status===404)notFound();
  throw error;
 });
 const records=profile.stats??[];
 const rankedAttempts=records.reduce((sum,score)=>sum+score.attempts,0);
 const best=records.reduce((score,row)=>Math.max(score,Math.round(row.best/row.total*100)),0);
 const perfect=records.filter(row=>row.best===row.total).length;
 return <main className="atlas-extra-page">
  <nav className="extra-nav" aria-label="Profile navigation"><Link href="/" className="btn quiet"><ArrowLeft size={17}/>Atlas</Link><Link href="/settings" className="btn secondary">Settings</Link></nav>
  <header className="community-hero">
   <Avatar avatar={profile.avatar}/>
   <div><p className="eyebrow">ATLAS PROFILE</p><h1>{profile.name}</h1>
    <p className="community-status"><span className={'presence-dot '+(profile.online?'is-live':'')} aria-hidden="true"/>{profile.lastSeen}</p>
    {profile.email&&<a className="community-email" href={'mailto:'+profile.email}>{profile.email}</a>}
   </div>
  </header>
  {profile.stats!==null&&<section className="community-section" aria-labelledby="accomplishments">
   <h2 id="accomplishments">Accomplishments</h2>
   <div className="community-metrics">
    <article><Trophy size={20}/><strong>{rankedAttempts}</strong><span>Ranked sessions</span></article>
    <article><Target size={20}/><strong>{rankedAttempts?best+'%':'—'}</strong><span>Best ranked score</span></article>
    <article><CheckCircle2 size={20}/><strong>{perfect}</strong><span>Perfect-score boards</span></article>
    <article><Compass size={20}/><strong>{new Set(records.map(record=>record.unit)).size}</strong><span>Units ranked</span></article>
   </div>
   {records.length>0?<div className="community-rows">{records.map(record=><article key={record.unit+record.total}>
    <div><small>{record.unit} · {record.total} QUESTIONS</small><h3>{record.title}</h3></div>
    <div><b>{record.best}/{record.total}</b><small>{record.attempts} ranked {record.attempts===1?'session':'sessions'}</small></div>
   </article>)}</div>:<p className="muted">No ranked sessions yet.</p>}
  </section>}
  {profile.activity!==null&&<section className="community-section">
   <h2>Study progress by unit</h2>
   {profile.activity.length?<div className="community-rows">{profile.activity.map(row=><article key={row.unit}>
    <div><small>{row.unit}</small><h3>{row.title}</h3></div>
    <div><b>{Math.round(row.correct/Math.max(1,row.total)*100)}% accuracy</b><small>{row.attempts} completed · {row.correct}/{row.total} correct</small></div>
   </article>)}</div>:<p className="muted">No completed unit sessions yet.</p>}
  </section>}
  {profile.recent!==null&&<section className="community-section">
   <h2>Recent sessions</h2>
   {profile.recent.length?<div className="community-rows">{profile.recent.map((row,index)=><article key={index}>
    <div><small>{row.unit} · {row.mode==='exam'?'TEST':'STUDY'}</small><h3>{row.title}</h3></div>
    <b>{row.correct}/{row.total}</b>
   </article>)}</div>:<p className="muted">No recently completed unit sessions.</p>}
  </section>}
  {profile.stats===null&&profile.activity===null&&profile.recent===null&&<div className="community-section"><BookOpen size={21}/><p>This profile is showing basic information.</p></div>}
 </main>;
}
