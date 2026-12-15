'use client';
import {useEffect,useId,useRef,useState} from 'react';
import {Check,LoaderCircle,RotateCcw,ShieldCheck,Upload,X} from 'lucide-react';
import Avatar,{AVATARS} from './avatar';
type Profile={name:string;avatar:number;photoUrl?:string|null};
export default function ProfileEditor({profile,autoFocus=true,onSaved,onSaving}:{profile?:Profile;autoFocus?:boolean;onSaved:(profile:Profile)=>void;onSaving:(saving:boolean)=>void}){
 const [name,setName]=useState(profile?.name||''),[avatar,setAvatar]=useState(profile?.avatar||0),[action,setAction]=useState<'keep'|'replace'|'remove'>('keep'),[draft,setDraft]=useState(''),[zoom,setZoom]=useState(1),[processing,setProcessing]=useState(false),[saving,setSaving]=useState(false),[error,setError]=useState('');
 const fileRef=useRef<HTMLInputElement>(null),bitmap=useRef<ImageBitmap|null>(null),generation=useRef(0),mounted=useRef(true);
 const zoomId=useId();
 useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;generation.current++;bitmap.current?.close();};},[]);
 function renderPhoto(image:ImageBitmap,scale:number){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const ctx=canvas.getContext('2d');if(!ctx)throw Error('Your browser could not prepare this photo.');
  const side=Math.min(image.width,image.height)/scale;ctx.fillStyle='#151923';ctx.fillRect(0,0,256,256);ctx.drawImage(image,(image.width-side)/2,(image.height-side)/2,side,side,0,0,256,256);
  const result=canvas.toDataURL('image/jpeg',.86);if(result.length>131095)throw Error('This image could not be reduced enough. Try a simpler photo.');return result;
 }
 async function chooseFile(file:File|undefined){
  if(!file||saving)return;const token=++generation.current;setError('');setProcessing(true);
  try{
   if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>8*1024*1024)throw Error('Choose a JPG, PNG, or WebP image up to 8 MB.');
   const h=new Uint8Array(await file.slice(0,16).arrayBuffer()),valid=file.type==='image/jpeg'?h[0]===255&&h[1]===216&&h[2]===255:file.type==='image/png'?[137,80,78,71,13,10,26,10].every((n,i)=>h[i]===n):String.fromCharCode(...h.slice(0,4))==='RIFF'&&String.fromCharCode(...h.slice(8,12))==='WEBP';
   if(!valid)throw Error('This file is not a supported photo.');
   const image=await createImageBitmap(file,{imageOrientation:'from-image'});
   if(!mounted.current||token!==generation.current){image.close();return;}
   if(image.width<32||image.height<32||image.width*image.height>32_000_000||Math.max(image.width,image.height)>12000){image.close();throw Error('Choose an image between 32 pixels and 32 megapixels.');}
   let next:string;
   try{next=renderPhoto(image,1);}catch(error){image.close();throw error;}
   bitmap.current?.close();bitmap.current=image;setDraft(next);setZoom(1);setAction('replace');
  }catch(e){if(mounted.current&&token===generation.current)setError(e instanceof Error?e.message:'Could not open this photo.');}
  finally{if(mounted.current&&token===generation.current)setProcessing(false);}
 }
 function changeZoom(value:number){if(!bitmap.current)return;try{setDraft(renderPhoto(bitmap.current,value));setZoom(value);setAction('replace');setError('');}catch(e){setError((e as Error).message);}}
 function chooseAvatar(index:number){generation.current++;bitmap.current?.close();bitmap.current=null;setProcessing(false);setAvatar(index);setDraft('');setAction('remove');setError('');}
 async function submit(e:React.FormEvent){e.preventDefault();if(processing||saving)return;setSaving(true);onSaving(true);setError('');try{
  const response=await fetch('/api/profile',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:name.trim(),avatar,photoAction:action,...(action==='replace'?{photo:draft}:{})})});
  const result:{profile?:Profile;error?:string}=await response.json();
  if(!response.ok)throw Error(result.error||'Could not save your profile. Try again.');
  if(typeof result.profile?.name!=='string'||!Number.isInteger(result.profile.avatar))throw Error('Your profile was saved, but the response could not be read. Reopen your profile to check it.');
  if(!mounted.current)return;
  bitmap.current?.close();bitmap.current=null;
  setName(result.profile.name);setAvatar(result.profile.avatar);setAction('keep');setDraft('');setZoom(1);
  onSaved(result.profile);
 }catch(e){if(mounted.current)setError((e as Error).message);}finally{if(mounted.current)setSaving(false);onSaving(false);}}
 const photo=action==='replace'?draft:action==='keep'?profile?.photoUrl:null;
 return <form onSubmit={submit} className="profile-editor">
  <p className="modal-intro muted">Your name and photo appear beside your leaderboard results.</p>
  <div className="photo-editor"><div className="photo-preview" aria-label="Profile preview">{action==='replace'&&draft?<img src={draft} alt="Your selected profile photo"/>:<Avatar avatar={avatar} photoUrl={photo} label="Current profile appearance"/>}{processing&&<span className="photo-processing"><LoaderCircle size={24} className="spin"/></span>}</div><div className="photo-actions"><button type="button" className="btn secondary" disabled={saving||processing} onClick={()=>fileRef.current?.click()}><Upload size={16}/>{photo?'Change photo':'Upload photo'}</button>{photo&&<button type="button" className="btn quiet" disabled={saving||processing} onClick={()=>chooseAvatar(avatar)}><X size={15}/>Remove photo</button>}<small>JPG, PNG, or WebP · up to 8 MB</small><small>Photos are cropped to a square.</small></div></div>
  <input ref={fileRef} className="sr-only" type="file" accept="image/jpeg,image/png,image/webp" aria-label="Choose profile photo" tabIndex={-1} onChange={e=>{const file=e.target.files?.[0];e.target.value='';void chooseFile(file);}}/>
  {action==='replace'&&draft&&<div className="photo-crop"><label htmlFor={zoomId}>Crop zoom <span>{Math.round(zoom*100)}%</span></label><input id={zoomId} aria-label="Photo crop zoom" type="range" min="1" max="3" step="0.05" value={zoom} disabled={saving||processing} onChange={e=>changeZoom(Number(e.target.value))}/><button type="button" className="btn quiet" disabled={saving||processing||zoom===1} onClick={()=>changeZoom(1)}><RotateCcw size={13}/>Reset crop</button></div>}
  <label className="field-label">Display name<input autoFocus={autoFocus} value={name} onChange={e=>setName(e.target.value)} minLength={2} maxLength={24} placeholder="Display name" disabled={saving} required/></label>
  <fieldset className="avatar-picker" disabled={saving}><legend>Or choose an avatar</legend><div className="avatar-grid">{AVATARS.map((x,i)=><button type="button" key={x} aria-label={'Choose avatar '+(i+1)} aria-pressed={avatar===i&&!photo} className={'avatar-option avatar-'+i+(avatar===i&&!photo?' chosen':'')} onClick={()=>chooseAvatar(i)}>{x}{avatar===i&&!photo&&<Check size={12}/>}</button>)}</div></fieldset>
  {error&&<p className="profile-error" role="alert">{error}</p>}
  <p className="fine"><ShieldCheck size={14}/>Your photo is resized before upload. Progress and saved questions stay private.</p>
  <button className="btn primary full" disabled={saving||processing||name.trim().length<2}>{saving?<><LoaderCircle size={16} className="spin"/>Saving profile…</>:processing?<><LoaderCircle size={16} className="spin"/>Preparing photo…</>:<><Check size={16}/>{profile?'Save profile':'Create profile'}</>}</button>
 </form>;
}
