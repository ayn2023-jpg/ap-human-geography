'use client';
import {useEffect,useState} from 'react';

export default function OnlinePresence({userKey}:{userKey?:string}){
 const [open,setOpen]=useState(false);
 const [online,setOnline]=useState<{count:number;names:string[]}|null>(null);
 useEffect(()=>{
  const controller=new AbortController();
  async function update(){
   if(document.visibilityState!=='visible')return;
   try{
    const response=await fetch('/api/presence',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({includeNames:open}),signal:controller.signal});
    const data=response.ok?await response.json():null;
    if(!controller.signal.aborted)setOnline(data);
   }catch{if(!controller.signal.aborted)setOnline(null);}
  }
  void update();
  const timer=window.setInterval(update,30_000);
  document.addEventListener('visibilitychange',update);
  return ()=>{controller.abort();window.clearInterval(timer);document.removeEventListener('visibilitychange',update);};
 },[open,userKey]);

 return <aside className="online-presence">
  <button type="button" aria-expanded={open} aria-label={open?'Hide online list':'Show online list'} onClick={()=>setOpen(!open)}>{online?online.count+' online':'Online · —'}</button>
  {open&&<div className="online-panel">
   <strong>Active in the last 90 seconds</strong>
   {userKey?<>
    {online?.names.length?<ul>{online.names.map((name,index)=><li key={index}>{name}</li>)}</ul>:<p>No active profiles right now.</p>}</>:<p>Sign in to see who is online.</p>}
  </div>}
 </aside>;
}
