'use client';
import {useEffect,useRef,useState} from 'react';
import {Headphones,Music2,SkipBack,SkipForward,X} from 'lucide-react';
import {loadMusicFiles,saveMusicFiles} from './local-music-storage';

type Track={title:string;url:string;file:File};
const maxBytes=150*1024*1024;
const openMusic=()=>window.dispatchEvent(new Event('atlas:open-music'));
export function MusicButton(){
 return <button type="button" className="btn secondary study-music-trigger" onClick={openMusic}><Headphones size={16}/>Music</button>;
}

export default function StudyMusic(){
 const [tracks,setTracks]=useState<Track[]>([]),[index,setIndex]=useState(0),[volume,setVolume]=useState(.45),[problem,setProblem]=useState(''),[loaded,setLoaded]=useState(false),[requested,setRequested]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null),audio=useRef<HTMLAudioElement>(null);
 const urls=useRef(new Set<string>()),startOnChange=useRef(false),opener=useRef<HTMLElement|null>(null);
 const current=tracks[index];
 const resumePosition=useRef<number|null>(null);
 const writeCounter=useRef(0);
 function track(file:File):Track{
  const url=URL.createObjectURL(file);urls.current.add(url);
  return {title:file.name.replace(/\.[^.]+$/,''),url,file};
 }
 function persist(files:File[]){
  const version=++writeCounter.current;
  void saveMusicFiles(files).catch(()=>{if(writeCounter.current===version)setProblem('Audio is available for this page. This browser could not save the playlist.');});
 }
 useEffect(()=>{
  const open=()=>{
   if(!dialog.current||dialog.current.open)return;
   opener.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
   setRequested(true);
   dialog.current.showModal();
  };
  window.addEventListener('atlas:open-music',open);
  try{
   const stored=window.localStorage.getItem('atlas-music-volume');
   if(stored!==null&&Number.isFinite(Number(stored)))setVolume(Math.max(0,Math.min(1,Number(stored))));
  }catch{}
  const created=urls.current;
  return ()=>{window.removeEventListener('atlas:open-music',open);created.forEach(url=>URL.revokeObjectURL(url));created.clear();};
 },[]);
 useEffect(()=>{
  if(!requested)return;
  let disposed=false;
  loadMusicFiles().then(files=>{
   if(disposed)return;
   let remembered=0;
   try{
    const saved=JSON.parse(sessionStorage.getItem('atlas-music-place')||'null');
    if(saved&&Number.isInteger(saved.index)&&saved.index>=0&&saved.index<files.length&&files[saved.index].name===saved.name){
     remembered=saved.index;
     if(Number.isFinite(saved.seconds)&&saved.seconds>=0)resumePosition.current=saved.seconds;
    }
   }catch{}
   setTracks(files.map(track));setIndex(remembered);
  }).catch(()=>{}).finally(()=>{if(!disposed)setLoaded(true);});
  return ()=>{disposed=true;};
 },[requested]);
 useEffect(()=>{if(audio.current)audio.current.volume=volume;},[volume]);
 useEffect(()=>{
  const remember=()=>{
   if(!current||!audio.current)return;
   try{sessionStorage.setItem('atlas-music-place',JSON.stringify({index,name:current.file.name,seconds:audio.current.currentTime}));}catch{}
  };
  window.addEventListener('pagehide',remember);
  return ()=>window.removeEventListener('pagehide',remember);
 },[index,current]);
 useEffect(()=>{
  if(!current?.url||!audio.current||!startOnChange.current)return;
  startOnChange.current=false;
  void audio.current.play().catch(error=>{if(error.name!=='AbortError')setProblem('Playback could not start. Try Play or select another track.');});
 },[current?.url]);

 function addFiles(files:FileList|null){
  if(!files)return;
  const supported=Array.from(files).filter(file=>file.type.startsWith('audio/')||/\.(mp3|m4a|aac|ogg|oga|opus|flac|wav|webm|aiff?)$/i.test(file.name));
  let bytes=tracks.reduce((sum,item)=>sum+item.file.size,0);
  const available=supported.filter(file=>{
   if(bytes+file.size>maxBytes)return false;
   bytes+=file.size;
   return true;
  }).slice(0,Math.max(0,100-tracks.length));
  setProblem(available.length===files.length?'':'Some files could not be added. Use supported audio files, up to 100 tracks and 150 MB total.');
  if(!available.length)return;
  const next=[...tracks,...available.map(track)];
  setTracks(next);persist(next.map(item=>item.file));
 }
 function select(next:number){
  if(next<0||next>=tracks.length)return;
  setProblem('');
  if(next===index){
   void audio.current?.play().catch(()=>setProblem('This audio format could not be played in this browser.'));
   return;
  }
  resumePosition.current=null;startOnChange.current=true;
  setIndex(next);
 }
 function clear(){
  audio.current?.pause();
  for(const url of urls.current)URL.revokeObjectURL(url);
  urls.current.clear();startOnChange.current=false;resumePosition.current=null;setIndex(0);setTracks([]);setProblem('');persist([]);
  try{sessionStorage.removeItem('atlas-music-place');}catch{}
 }

 return <dialog ref={dialog} aria-labelledby="study-music-title" className="modal study-music" onClose={()=>opener.current?.focus({preventScroll:true})}>
  <header className="modal-head"><h2 id="study-music-title"><Music2 size={22}/> Study music</h2><button type="button" className="icon-btn" aria-label="Close music player" onClick={()=>dialog.current?.close()}><X size={20}/></button></header>
  <p className="muted">Your playlist stays on this device. Close the player to keep listening, or press Play to resume after opening a new page.</p>
  <label className="music-files"><span>Add audio files</span><input type="file" disabled={!loaded} accept="audio/*,.mp3,.m4a,.aac,.flac,.ogg,.opus,.wav,.webm,.aiff" multiple onChange={event=>{addFiles(event.target.files);event.target.value='';}}/></label>
  <div className="music-current">
   <strong>{current?.title??(loaded?'No track selected':'Loading playlist…')}</strong>
   <audio ref={audio} src={current?.url} controls={!!current} preload="metadata"
    onLoadedMetadata={event=>{const offset=resumePosition.current;resumePosition.current=null;if(offset!==null&&offset<event.currentTarget.duration)event.currentTarget.currentTime=offset;}}
    onEnded={()=>{if(index+1<tracks.length)select(index+1);}}
    onError={()=>{if(current)setProblem('This browser can’t play that audio file. Try another track.');}}/>
   {current&&<div className="music-actions"><button type="button" className="btn secondary" disabled={index===0} onClick={()=>select(index-1)} aria-label="Previous track"><SkipBack size={17}/></button>
    <button type="button" className="btn secondary" disabled={index+1>=tracks.length} onClick={()=>select(index+1)} aria-label="Next track"><SkipForward size={17}/></button>
    <label>Volume <input aria-label="Music volume" type="range" min="0" max="1" step=".01" value={volume} onChange={event=>{const next=Number(event.target.value);setVolume(next);try{localStorage.setItem('atlas-music-volume',String(next));}catch{}}}/></label>
   </div>}
  </div>
  {!!tracks.length&&<div className="music-queue"><div><h3>Playlist</h3><button type="button" className="btn quiet" onClick={clear}>Clear</button></div>
   <ol>{tracks.map((track,i)=><li key={track.url}><button type="button" className="btn quiet" aria-current={i===index?'true':undefined} onClick={()=>select(i)}>{track.title}</button></li>)}</ol>
  </div>}
  {problem&&<p role="status" className="music-error">{problem}</p>}
 </dialog>;
}
