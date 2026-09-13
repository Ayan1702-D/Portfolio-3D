// import type { Metadata } from "next";
// import Link from "next/link";

// export const metadata: Metadata = { title: "404 — Page Not Found" };

// export default function NotFound() {
//   return (
//     <>
//       <style>{`
//         @keyframes blob-pulse { 0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.03; } 50% { transform: translate(-50%, -50%) scale(1.18); opacity: 0.06; } }
//         .not-found-blob { position: absolute; top: 50%; left: 50%; width: 700px; height: 700px; border-radius: 50%; background: radial-gradient(circle, var(--color-foreground) 0%, transparent 70%); animation: blob-pulse 6s ease-in-out infinite; pointer-events: none; }
//         @media (prefers-reduced-motion: reduce) { .not-found-blob { animation: none; opacity: 0.03; } }
//       `}</style>

//       <div className="relative min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-6 overflow-hidden">
//         <div className="not-found-blob" aria-hidden="true" />
//         <div className="relative z-10 flex flex-col items-center text-center max-w-xl">
//           <h1 className="text-[clamp(6rem,20vw,12rem)] font-black leading-none tracking-tighter text-foreground mb-4">404</h1>
//           <div className="w-16 h-1.5 rounded-full bg-foreground mb-8" />
//           <p className="text-3xl sm:text-4xl font-black tracking-tight text-foreground mb-4">This page doesn&apos;t exist<span className="text-primary">.</span></p>
//           <p className="text-muted-foreground text-lg leading-relaxed mb-12">You may have followed a broken link or mistyped the URL.</p>
//           <div className="flex flex-col sm:flex-row items-center gap-4">
//             <Link href="/" className="inline-flex items-center px-8 py-3.5 bg-foreground text-background font-bold rounded-full hover:scale-105 active:scale-95 transition-all shadow-md">Go Home</Link>
//             <Link href="/projects" className="inline-flex items-center px-8 py-3.5 bg-secondary border border-border text-foreground font-bold rounded-full hover:bg-secondary/80 hover:scale-105 active:scale-95 transition-all shadow-sm">View Projects</Link>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "404 — Page Not Found" };

export default function NotFound() {
  return (
    <>
      <style>{`
        @keyframes blob-pulse { 0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.08; } 50% { transform: translate(-50%, -50%) scale(1.18); opacity: 0.12; } }
        .not-found-blob { position: absolute; top: 50%; left: 50%; width: 700px; height: 700px; border-radius: 50%; background: radial-gradient(circle, var(--color-primary) 0%, transparent 70%); animation: blob-pulse 6s ease-in-out infinite; pointer-events: none; }
        @media (prefers-reduced-motion: reduce) { .not-found-blob { animation: none; opacity: 0.08; } }
      `}</style>

      <div className="relative min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-6 overflow-hidden">
        <div className="not-found-blob" aria-hidden="true" />
        <div className="relative z-10 flex flex-col items-center text-center max-w-xl">
          <h1 className="text-[clamp(6rem,20vw,12rem)] font-black leading-none tracking-tighter text-foreground mb-4">404</h1>
          <div className="w-16 h-1.5 rounded-full bg-primary mb-8" />
          <p className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-4">This page doesn&apos;t exist.</p>
          <p className="text-muted-foreground text-base leading-relaxed mb-10">You may have followed a broken link or mistyped the URL.</p>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Link href="/" className="inline-flex items-center px-7 py-3 bg-foreground text-background font-semibold rounded-full shadow-subtle hover:bg-foreground/90 transition-all">Go Home</Link>
            <Link href="/projects" className="inline-flex items-center px-7 py-3 bg-card border border-border text-foreground font-semibold rounded-full shadow-subtle hover:bg-secondary transition-all">View Projects</Link>
          </div>
        </div>
      </div>
    </>
  );
}