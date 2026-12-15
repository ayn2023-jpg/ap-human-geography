'use client';
import {createContext,useContext,useEffect,useId,useRef,useState,type ReactNode} from 'react';
import {ChevronRight,Info,Users} from 'lucide-react';
import Avatar from './avatar';

type Person={id:string;name:string;avatar:number;online:boolean;lastSeen:string};
type Directory={people:Person[];hasMore:boolean};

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
    const value=response.ok?await response.json() as T:null;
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

const OnlineCount=createContext<number|undefined>(undefined);
export function PresenceProvider({children}:{children:ReactNode}){
 const {value}=usePresenceRequest<{count:number}>('/api/presence',true);
 return <OnlineCount.Provider value={value?.count}>{children}</OnlineCount.Provider>;
}
export default function OnlinePresence(){
 const panelId=useId();
 const root=useRef<HTMLElement>(null),trigger=useRef<HTMLButtonElement>(null);
 const [open,setOpen]=useState(false),[showAll,setShowAll]=useState(false),[page,setPage]=useState(0);
 const count=useContext(OnlineCount);
 const directory=usePresenceRequest<Directory>(open?`/api/presence/directory?show=${showAll?'all':'online'}&page=${page}`:null);
 const error=directory.value===null;
 useEffect(()=>{
  if(!open)return;
  function dismiss(event:PointerEvent){
   if(event.target instanceof Node&&!root.current?.contains(event.target))setOpen(false);
  }
  document.addEventListener('pointerdown',dismiss);
  return()=>document.removeEventListener('pointerdown',dismiss);
 },[open]);
 return <aside className="online-presence" ref={root} onKeyDown={event=>{
  if(event.key==='Escape'&&open){event.stopPropagation();setOpen(false);trigger.current?.focus();}
 }}>
  <button type="button" ref={trigger} className="presence-toggle" aria-expanded={open} aria-controls={open?panelId:undefined} onClick={()=>setOpen(!open)}>
   <span className={'presence-dot '+(count!==undefined?'is-live':'')} aria-hidden="true"/>
   <span>{count!==undefined?`${count} online`:'Online · —'}</span><Info size={14} aria-hidden="true"/>
  </button>
  {open&&<section id={panelId} className="online-panel" aria-label="Atlas community">
    <div className="presence-heading"><Users size={18}/><h2>People on Atlas</h2></div>
    <p className="presence-note">Open tabs check in automatically. Guests count anonymously.</p>
    <div className="presence-filters" role="group" aria-label="Filter profiles">
     <button type="button" aria-pressed={!showAll} onClick={()=>{setShowAll(false);setPage(0);}}>Online now</button>
     <button type="button" aria-pressed={showAll} onClick={()=>{setShowAll(true);setPage(0);}}>All profiles</button>
    </div>
    {directory.value&&<>{directory.value.people.length?<ul className="presence-people">{directory.value.people.map(person=><li key={person.id}><a href={'/people/'+person.id}><Avatar avatar={person.avatar}/>

     <span><strong>{person.name}</strong><small><span className={'presence-dot '+(person.online?'is-live':'')} aria-hidden="true"/>{person.lastSeen}</small></span><ChevronRight size={15} aria-hidden="true"/>
    </a></li>)}</ul>:<p>{page?'No profiles on this page.':showAll?'No Atlas profiles yet.':'No signed-in profiles are online right now.'}</p>}
    {(page>0||directory.value.hasMore)&&<div className="presence-pagination"><button type="button" disabled={!page} onClick={()=>setPage(page-1)}>Previous</button><span>Page {page+1}</span><button type="button" disabled={!directory.value.hasMore} onClick={()=>setPage(page+1)}>Next</button></div>}</>}
   {error?<div role="status">Couldn’t load this view. <button type="button" onClick={directory.retry}>Try again</button></div>
    :directory.value===undefined&&<p role="status">Loading…</p>}
  </section>}
 </aside>;
}
