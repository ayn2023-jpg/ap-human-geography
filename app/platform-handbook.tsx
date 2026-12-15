'use client';
import {useState} from 'react';
import {Bookmark,BookOpen,Download,ImagePlus,Keyboard,Search,Settings2,ShieldCheck,Sparkles,Trophy,X,Zap} from 'lucide-react';
const features=[
 {Icon:BookOpen,title:'Public Study Tools',text:'Open Study Tools from the footer for core flashcards, a printable glossary, and a population calculator. You can share a unit’s Study Tools link with anyone.'},
 {Icon:ImagePlus,title:'Your profile',text:'Choose a display name, a built-in avatar, or a photo from your computer. Preview and crop your photo before saving. Your name and picture appear on your leaderboard results.'},
 {Icon:Zap,title:'Guest sample',text:'Try 10 questions across the units. Sign in with ChatGPT to see results, start full quizzes, and save progress.'},
 {Icon:Settings2,title:'Quiz setup',text:'Choose 1–100 randomized questions from a unit. A 50-question challenge uses a fixed 60-minute timer. A 100-question challenge is untimed where available. Other lengths offer an optional timer.'},
 {Icon:BookOpen,title:'Study or Test',text:'Study gives hints and explanations as you go. Test shows feedback after you finish. Both modes can qualify for your unit’s leaderboard.'},
 {Icon:Sparkles,title:'Adaptive Study',text:'After a correct answer, the next question moves toward application. A miss brings a simpler check when available. Your selected topics and question set stay balanced.'},
 {Icon:Search,title:'Hints',text:'In Study mode, tap Hint for one short clue about what to look for. Check your answer to see the explanation. Test keeps all help hidden until you finish.'},
 {Icon:Settings2,title:'Resume or quit',text:'Resume picks up your latest session. The small Quit link discards unfinished work without recording an attempt or changing your scores or rankings. Quitting also works when an unopened session’s timer has expired.'},
 {Icon:Sparkles,title:'Focused practice',text:'Your results highlight concepts you missed or studied with help. Choose Practice these concepts for a short adaptive Study session focused on those ideas. Ranked challenges keep their own unit standings.'},
 {Icon:Bookmark,title:'Saved for later',text:'Bookmark questions from quizzes, results, or Study Tools. Filter your archive by unit and reopen the question with its explanation.'},
 {Icon:BookOpen,title:'Study Tools',text:'Review 50 core cards per unit. Flip a card and choose Review again to add it to your review list. Your review list and your place in each deck are saved in this browser. Open a card full screen for more room. Study Tools also includes the glossary and population calculator.'},
 {Icon:Trophy,title:'Unit leaderboards',text:'Finish all 50 within 60 minutes or complete the untimed 100-question challenge where available. Study and Test both qualify. Each challenge has its own standings.'},
 {Icon:Keyboard,title:'Keyboard shortcuts',text:'In quizzes, use 1–4 or A–D to choose, then Enter to check or continue. In flashcards, ↑ and ↓ flip the card, ← and → move between cards, and Esc exits full screen. Inputs keep their normal behavior.'},
 {Icon:Download,title:'Offline HTML',text:'Use Download full set in the footer for one HTML file with every current question, hint, explanation, and visual. Offline practice stays in that browser and does not submit leaderboard scores.'},
];
export default function PlatformHandbook(){
 const [query,setQuery]=useState(''),matches=features.filter(f=>(f.title+' '+f.text).toLowerCase().includes(query.trim().toLowerCase()));
 return <div className="handbook-content"><p className="muted modal-intro">Quiz settings, study tools, and account features.</p><div className="search handbook-search"><Search size={17}/><input autoFocus type="search" aria-label="Search the handbook" placeholder="Search photos, timer, shortcuts…" value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button type="button" className="icon-btn" aria-label="Clear handbook search" onClick={()=>setQuery('')}><X size={15}/></button>}</div><p className="sr-only" role="status">{matches.length} handbook topics</p><div className="handbook-grid">{matches.map(({Icon,title,text})=><article key={title}><div className="handbook-icon"><Icon size={20}/></div><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>{!matches.length&&<p className="handbook-empty">No matching topics. Try “timer,” “photo,” or “saved.”</p>}<p className="handbook-privacy"><ShieldCheck size={16}/>Your study history and saved questions are private to your account.</p></div>;
}
