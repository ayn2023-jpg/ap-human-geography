'use client';

import {useEffect,useState} from 'react';

type Preference='solid-panels'|'touch-feedback';
const options=[
 {key:'solid-panels',label:'Reduce transparency',detail:'Use solid panels and turn off background blur.'},
 {key:'touch-feedback',label:'Quiz touch feedback',detail:'Give answer taps a short vibration on devices that support it.'},
] as const;
const eventName='atlas-interface-preference';
const storageKey=(key:Preference)=>'atlas-'+key;

function enabled(key:Preference){
 try{return window.localStorage.getItem(storageKey(key))==='1';}
 catch{return false;}
}

export function InterfacePreferences(){
 useEffect(()=>{
  const sync=()=>document.documentElement.toggleAttribute('data-atlas-solid',enabled('solid-panels'));
  sync();
  window.addEventListener('storage',sync);
  window.addEventListener(eventName,sync);
  return()=>{
   window.removeEventListener('storage',sync);
   window.removeEventListener(eventName,sync);
  };
 },[]);
 return null;
}

export function quizTapFeedback(event:MouseEvent){
 if('pointerType' in event&&event.pointerType==='touch'&&enabled('touch-feedback')){
  navigator.vibrate?.(12);
 }
}

export function InterfaceControls(){
 const [values,setValues]=useState<Record<Preference,boolean>>({'solid-panels':false,'touch-feedback':false});
 const [available,setAvailable]=useState(false);
 const [error,setError]=useState('');
 useEffect(()=>{
  function sync(){setValues({'solid-panels':enabled('solid-panels'),'touch-feedback':enabled('touch-feedback')});}
  sync();
  setAvailable(typeof navigator.vibrate==='function');
  window.addEventListener('storage',sync);
  return()=>window.removeEventListener('storage',sync);
 },[]);
 function change(key:Preference,value:boolean){
  try{window.localStorage.setItem(storageKey(key),value?'1':'0');}
  catch{setError('This browser could not save your preference.');return;}
  setValues(current=>({...current,[key]:value}));
  setError('');
  window.dispatchEvent(new Event(eventName));
 }
 return <>
  {options.map(option=><label key={option.key} className="atlas-settings-switch-row">
   <span><strong>{option.label}</strong><small>{option.key==='touch-feedback'&&!available?'Vibration is unavailable in this browser.':option.detail}</small></span>
   <input type="checkbox" role="switch" checked={values[option.key]} disabled={option.key==='touch-feedback'&&!available}
    onChange={event=>change(option.key,event.target.checked)}/>
   <span className="atlas-settings-switch" aria-hidden="true"/>
  </label>)}
  {error&&<p className="atlas-settings-error" role="status">{error}</p>}
 </>;
}
