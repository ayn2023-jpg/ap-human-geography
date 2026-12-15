'use client';
import {useState} from 'react';
import Link from 'next/link';
import {Headphones,ShieldCheck,UserRound} from 'lucide-react';
import type {ProfileSharing} from '../../lib/live-presence';
import ProfileEditor from '../profile-editor';

type Profile={name:string;avatar:number;photoUrl?:string|null};
const fields:{key:keyof ProfileSharing;label:string;description:string}[]=[
 {key:'ranked',label:'Ranked accomplishments',description:'Best ranked scores and challenge totals on your profile. Leaderboard standings are still visible on the boards.'},
 {key:'activity',label:'Personal study totals',description:'Completed sessions and accuracy by unit.'},
 {key:'history',label:'Recent quiz scores',description:'Results from your ten most recent completed unit quizzes.'},
 {key:'lastSeen',label:'Approximate last visit',description:'A broad time range after you go offline. Open tabs can still show you as online.'},
 {key:'email',label:'ChatGPT account email',description:'Show your email address to any signed-in Atlas member who opens your profile.'},
];

export default function SettingsPanel({sharing,profile:initialProfile,signIn}:{sharing:ProfileSharing|null;profile:Profile|null;signIn:string}){
 const [profile,setProfile]=useState(initialProfile),[prefs,setPrefs]=useState(sharing),[saved,setSaved]=useState(sharing),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[appearanceMessage,setAppearanceMessage]=useState('');
 async function save(event:React.FormEvent){
  event.preventDefault();
  if(!prefs||busy)return;
  setBusy(true);setMessage('');
  try{
   const response=await fetch('/api/profile-sharing',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(prefs)});
   const data=await response.json() as Partial<ProfileSharing>&{error?:string};
   if(!response.ok)throw Error(data.error||'Could not save sharing settings.');
   if(!fields.every(({key})=>typeof data[key]==='boolean'))throw Error('Could not verify the saved settings. Try reopening Settings.');
   setPrefs(data as ProfileSharing);setSaved(data as ProfileSharing);setMessage('Sharing settings saved.');
  }catch(error){setMessage(error instanceof Error?error.message:'Could not save sharing settings.');}
  finally{setBusy(false);}
 }
 const changed=fields.some(({key})=>prefs?.[key]!==saved?.[key]);
 return <div className="settings-stack">
  <section className="community-section"><h2><Headphones size={21}/>Study music</h2><p>Build a playlist from audio files on this device and keep it playing while you study.</p>
   <button type="button" className="btn primary" onClick={()=>window.dispatchEvent(new Event('atlas:open-music'))}>Open music player</button>
  </section>
  {prefs?<><section className="community-section"><h2><UserRound size={21}/>Profile appearance</h2>
   {profile?<><ProfileEditor profile={profile} onSaved={next=>{setProfile(next);setAppearanceMessage('Profile appearance saved.');}} onSaving={saving=>{if(saving)setAppearanceMessage('');}}/><p role="status">{appearanceMessage}</p></>:<p><Link href="/">Create your Atlas profile</Link> to appear in the directory.</p>}
  </section>
  <section className="community-section"><h2><ShieldCheck size={21}/>Profile sharing</h2><p>Your display name and online status appear in the directory. Choose what else appears on your profile.</p>
   <form onSubmit={save}>
    <fieldset disabled={busy}>
     <legend className="sr-only">Profile visibility settings</legend>
     {fields.map(field=><label className="settings-row" key={field.key}><span><strong>{field.label}</strong><small>{field.description}</small></span>
      <input type="checkbox" checked={prefs[field.key]} onChange={event=>setPrefs({...prefs,[field.key]:event.target.checked})}/>
     </label>)}
    </fieldset>
    <div className="settings-actions"><button className="btn primary" disabled={!changed||busy}>{busy?'Saving…':'Save sharing settings'}</button><p role="status">{message}</p></div>
   </form>
  </section></>:<section className="community-section"><h2>Profile settings</h2><p>Sign in to manage what appears on your Atlas profile.</p><a className="btn secondary" href={signIn}>Sign in with ChatGPT</a></section>}
 </div>;
}
