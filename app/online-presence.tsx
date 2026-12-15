'use client';
import {useEffect,useId,useState} from 'react';
import {ArrowLeft,ChevronRight,Info,Users} from 'lucide-react';

type Person={id:string;name:string;online:boolean;lastSeen:string};
type Directory={people:Person[];hasMore:boolean};
type Profile=Omit<Person,'id'>&{stats:{unit:string;best:number;total:number;attempts:number}[]};

function usePresenceRequest<T>(path:string|null,pulse=false){
 const [result,setResult]=useState<{path:string;value:T|null}>();
 const [retry,setRetry]=useState(0);
 useEffect(()=>{
  if(!path)return;
  const controller=new AbortController();
  let pending=false;
  async function update(){
   if(pending||controller.signal.aborted)return;
   pending=true;
   try{
    const response=await fetch(path!,{
     signal:controller.signal,cache:'no-store',
     ...(pulse?{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'}:{})
    });
    const value=response.ok?await response.json():null;
    if(!controller.signal.aborted)setResult({path:path!,value});
   }catch{
    if(!controller.signal.aborted)setResult({path:path!,value:null});
   }finally{pending=false;}
  }
  void update();
  const timer=window.setInterval(update,45_000);
  document.addEventListener('visibilitychange',update);
  return ()=>{controller.abort();window.clearInterval(timer);document.removeEventListener('visibilitychange',update);};
 },[path,pulse,retry]);
 return {value:path&&result?.path===path?result.value:undefined,retry:()=>setRetry(n=>n+1)};
}

export default function OnlinePresence(){
 const panelId=useId();
 const [open,setOpen]=useState(false),[showAll,setShowAll]=useState(false),[page,setPage]=useState(0),[selected,setSelected]=useState<Person|null>(null);
 const {value:online}=usePresenceRequest<{count:number}>('/api/presence',true);
 const directory=usePresenceRequest<Directory>(open&&!selected?`/api/presence/directory?show=${showAll?'all':'online'}&page=${page}`:null);
 const profile=usePresenceRequest<Profile>(open&&selected?'/api/presence/profiles/'+selected.id:null);
 const error=selected?profile.value===null:directory.value===null;
 return <aside className="online-presence">
  <button type="button" className="presence-toggle" aria-expanded={open} aria-controls={open?panelId:undefined} onClick={()=>{setOpen(!open);if(open)setSelected(null);}}>
   <span className={'presence-dot '+(online?'is-live':'')} aria-hidden="true"/>
   <span>{online?`${online.count} online`:'Online · —'}</span><Info size={14} aria-hidden="true"/>
  </button>
  {open&&<section id={panelId} className="online-panel" aria-label="Atlas community" onKeyDown={event=>{
   if(event.key==='Escape'){if(selected)setSelected(null);else setOpen(false);}
  }}>
   {selected?<div className="presence-profile">
    <button type="button" className="presence-back" onClick={()=>setSelected(null)}><ArrowLeft size={15}/>Back to people</button>
    <h2>{profile.value?.name??selected.name}</h2>
    <p>{profile.value?.lastSeen??selected.lastSeen}</p>
    {profile.value&&<><h3>Ranked quiz results</h3>{profile.value.stats.length?<dl>{profile.value.stats.map(stat=><div key={stat.unit+stat.total}><dt>{stat.unit}</dt><dd><b>{stat.best}/{stat.total}</b> best · {stat.attempts} {stat.attempts===1?'attempt':'attempts'}</dd></div>)}</dl>:<p>No ranked quiz results yet.</p>}</>}
   </div>:<>
    <div className="presence-heading"><Users size={18}/><h2>People on Atlas</h2></div>
    <p className="presence-note">Open tabs check in automatically. Guests count anonymously.</p>
    <div className="presence-filters" role="group" aria-label="Filter profiles">
     <button type="button" aria-pressed={!showAll} onClick={()=>{setShowAll(false);setPage(0);}}>Online now</button>
     <button type="button" aria-pressed={showAll} onClick={()=>{setShowAll(true);setPage(0);}}>All profiles</button>
    </div>
    {directory.value&&<>{directory.value.people.length?<ul className="presence-people">{directory.value.people.map(person=><li key={person.id}><button type="button" onClick={()=>setSelected(person)}>
     <span className={'presence-dot '+(person.online?'is-live':'')} aria-hidden="true"/>
     <span><strong>{person.name}</strong><small>{person.lastSeen}</small></span><ChevronRight size={15} aria-hidden="true"/>
    </button></li>)}</ul>:<p>{page?'No profiles on this page.':showAll?'No Atlas profiles yet.':'No signed-in profiles are online right now.'}</p>}
    {(page>0||directory.value.hasMore)&&<div className="presence-pagination"><button type="button" disabled={!page} onClick={()=>setPage(page-1)}>Previous</button><span>Page {page+1}</span><button type="button" disabled={!directory.value.hasMore} onClick={()=>setPage(page+1)}>Next</button></div>}</>}
   </>}
   {error?<div role="status">Couldn’t load this view. <button type="button" onClick={selected?profile.retry:directory.retry}>Try again</button></div>
    :(selected?profile.value:directory.value)===undefined&&<p role="status">Loading…</p>}
  </section>}
 </aside>;
}
