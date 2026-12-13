'use client';

import {useState} from 'react';
import {courseIcon} from './course-icon';

type PreviewCourse = {
  id: string;
  code: string;
  title: string;
  color: string;
  icon: string;
  topics: string[];
  count: number;
};

export default function CoursePreview({courses}: {courses: PreviewCourse[]}) {
  const [selected,setSelected]=useState<string|null>(null);
  const course=courses.find(item=>item.id===selected)??courses[0];
  if(!course)return null;
  const Icon=courseIcon(course.icon);
  return <section className="course-preview" aria-label="Available quizzes">
    <div className="preview-atmosphere" aria-hidden="true">
      <svg viewBox="0 0 560 560" fill="none" focusable="false">
        <g className="preview-contours" stroke="currentColor" strokeWidth=".8">
          <circle cx="280" cy="280" r="242" />
          <ellipse cx="280" cy="280" rx="118" ry="242" transform="rotate(24 280 280)" />
          <ellipse cx="280" cy="280" rx="242" ry="96" transform="rotate(-24 280 280)" />
          <ellipse cx="280" cy="280" rx="242" ry="169" transform="rotate(-24 280 280)" />
        </g>
        <g className="preview-orbit">
          <circle cx="280" cy="280" r="258" stroke="currentColor" strokeWidth=".8" strokeDasharray="2 9" />
          <circle cx="280" cy="22" r="4" fill="currentColor" />
          <circle cx="280" cy="22" r="11" stroke="currentColor" strokeOpacity=".25" />
        </g>
        <g className="preview-orbit preview-orbit-inner">
          <circle cx="40" cy="280" r="3" fill="currentColor" />
          <path d="M40 280a240 240 0 0 1 240-240" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </svg>
    </div>
    <div className="course-preview-heading">
      <span className="eyebrow">EXPLORE THE UNITS</span>
      <div className="preview-heading-tools">
        <span>{courses.length} units</span>
      </div>
    </div>
    <div className="preview-unit-picker" role="group" aria-label="Choose a unit to preview">
      {courses.map(item=><button key={item.id} type="button" aria-label={item.code+' · '+item.title}
        aria-pressed={item.id===course.id} onClick={()=>setSelected(item.id)}>{item.code.replace('UNIT ','')}</button>)}
    </div>
    <div className="preview-selection" aria-live="polite">
      <article key={course.id} className={'preview-course '+course.color}>
        <span className="preview-course-icon"><Icon size={23}/></span>
        <div className="preview-course-copy">
          <small>{course.code}</small>
          <h2>{course.title}</h2>
          <p>{course.topics.slice(0,2).join(' · ')}</p>
        </div>
        <span className="preview-course-count"><b>{course.count}</b><small>questions</small></span>
      </article>
    </div>
  </section>;
}
