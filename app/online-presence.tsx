'use client';
import {useEffect,useState} from 'react';

export default function OnlinePresence({userKey}:{userKey?:string}){
 const [open,setOpen]=useState(false),[listed,setListed]=useState(false);
 const [online,setOnline]=useState<{count:number;names:string[]}|null>(null);
 useEffect(()=>{
  const controller=new AbortController();
  async function update(){
   if(document.visibilityState!=='visible')return;
   try{
    const response=await fetch('/api/presence',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({listed,includeNames:open}),signal:controller.signal});
    const data=response.ok?await response.json():null;
    if(!controller.signal.aborted)setOnline(data);
   }catch{if(!controller.signal.aborted)setOnline(null);}
  }
  void update();
  const timer=window.setInterval(update,30_000);
  document.addEventListener('visibilitychange',update);
  return ()=>{controller.abort();window.clearInterval(timer);document.removeEventListener('visibilitychange',update);};
 },[open,listed,userKey]);
 if(!online&&!open)return null;
 return <aside className="online-presence">
  {open&&<div className="online-panel">
   <strong>Active in the last 90 seconds</strong>
   {userKey?<><label><input type="checkbox" checked={listed} onChange={event=>setListed(event.target.checked)}/> Show my display name</label>
    {online?.names.length?<ul>{online.names.map((name,index)=><li key={index}>{name}</li>)}</ul>:<p>No one is sharing their name right now.</p>}</>:<p>Sign in to see people who chose to share their names.</p>}
  </div>}
  <button type="button" aria-expanded={open} aria-label={open?'Hide online list':'Show online list'} onClick={()=>setOpen(!open)}>{online?online.count+' online':'Online'}</button>
 </aside>;
}
