'use client';
import {useEffect,useState} from 'react';
export const AVATARS=['🪐','🦊','🌊','🌵','🦉','🚀','🌙','🦋'];
export default function Avatar({avatar=0,photoUrl,className='',label}:{avatar?:number;photoUrl?:string|null;className?:string;label?:string}){
 const [failed,setFailed]=useState(false);useEffect(()=>setFailed(false),[photoUrl]);
 const photo=typeof photoUrl==='string'&&/^\/api\/profile-photo\/[a-f0-9-]+$/.test(photoUrl)&&!failed;
 return <span className={`avatar avatar-${avatar} ${photo?'photo-avatar':''} ${className}`} role={label?'img':undefined} aria-label={label}>{photo?<img src={photoUrl!} alt="" loading="lazy" decoding="async" onError={()=>setFailed(true)}/>:<span aria-hidden="true">{AVATARS[avatar]||AVATARS[0]}</span>}</span>;
}
