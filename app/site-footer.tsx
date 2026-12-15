import Link from 'next/link';
import {Download,Layers} from 'lucide-react';

export default function SiteFooter({questionCount}:{questionCount:number}) {
  return <footer className="site-footer">
    <span className="footer-brand">atlas.<b>AP HUMAN GEOGRAPHY</b></span>
    <span className="footer-credit">Made by Narayan Yadav</span>
    <div className="footer-links">
      <Link className="download-link" href="/tools"><Layers size={14}/>Study Tools</Link>
      <a className="download-link" href="/download" download="atlas-complete.html" title={`All ${questionCount} current questions, hints, explanations, and visuals. Open the file to study offline.`}>
        <Download size={14}/>Download full set · HTML
      </a>
    </div>
  </footer>;
}
