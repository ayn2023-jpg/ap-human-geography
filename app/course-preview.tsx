'use client';

import {useState} from 'react';
import {BookOpen} from 'lucide-react';
import {courseIcon} from './course-icon';

type PreviewCourse = {
 id:string;
 code:string;
 title:string;
 icon:string;
 color:string;
 topics:string[];
 count:number;
};

export default function CoursePreview({courses}:{courses:PreviewCourse[]}){
 const [selected,setSelected]=useState<string|null>(null);
 const course=courses.find(item=>item.id===selected)??courses[0];
 if(!course)return null;
 return <section className="atlas-catalog" aria-labelledby="catalog-heading">
  <header><h2 id="catalog-heading">Course catalog</h2><span>{courses.length} units</span></header>
  <div className="atlas-catalog-list" role="group" aria-label="Preview a unit">
   {courses.map(item=>{
    const Icon=courseIcon(item.icon);
    return <button key={item.id} type="button" aria-pressed={item.id===course.id} onClick={()=>setSelected(item.id)}>
     <span className={'atlas-catalog-icon course-tone '+item.color}><Icon size={19}/></span><span>{item.title}</span><small>{item.code.replace('UNIT ','')}</small>
    </button>;
   })}
  </div>
  <div className="atlas-catalog-selection" aria-live="polite">
   <div><strong>{course.count} practice questions</strong><p>{course.topics.slice(0,3).join(' · ')}</p></div>
   <a className="btn secondary" href={'/tools?unit='+course.id}><BookOpen size={16}/>Review unit</a>
  </div>
 </section>;
}
