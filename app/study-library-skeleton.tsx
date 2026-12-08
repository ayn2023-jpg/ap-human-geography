export default function StudyLibrarySkeleton(){
 return <div className="study-library-skeleton" role="status" aria-label="Loading your study library">
  <span className="sr-only">Loading your study library…</span>
  <div className="skeleton-toolbar" aria-hidden="true"><i/><i/></div>
  <div className="skeleton-card" aria-hidden="true">
   <div className="skeleton-meta"><i/><i/></div>
   <div className="skeleton-copy"><i/><i/><i/></div>
   <div className="skeleton-actions"><i/><i/><i/></div>
  </div>
 </div>;
}
