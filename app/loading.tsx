import { ArrowRight } from "lucide-react";

export default function Loading() {
  return (
    <div className="loading-screen" role="status" aria-live="polite" aria-label="Loading page">
      <div className="loading-brand"><span>AP</span><i /></div>
      <div className="loading-copy"><p>AYAN PATHAK <span>·</span> PORTFOLIO</p><h1>Loading the next<br/><strong>chapter.</strong></h1><div className="loading-progress"><i /></div><div className="loading-foot"><span>Preparing your view</span><ArrowRight size={14}/></div></div>
      <div className="loading-orb" aria-hidden="true"><i/><i/><b/></div>
    </div>
  );
}
