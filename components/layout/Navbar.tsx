// "use client";

// import { useState, useRef, useEffect } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { NAVIGATION, PERSONAL_INFO } from "@/lib/constants";
// import { Download, Menu, X, Command } from "lucide-react";
// import gsap from "gsap";
// import clsx from "clsx";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const pathname = usePathname();
//   const menuRef = useRef<HTMLDivElement>(null);
//   const initialized = useRef(false);

//   // Determine if we are on the dark Contact page
//   const isContact = pathname === "/contact";

//   useEffect(() => {
//     if (!menuRef.current) return;
//     if (!initialized.current) {
//       gsap.set(menuRef.current, { y: "-100%", opacity: 0 });
//       initialized.current = true;
//       return;
//     }
//     if (isOpen) {
//       gsap.to(menuRef.current, { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" });
//     } else {
//       gsap.to(menuRef.current, { y: "-100%", opacity: 0, duration: 0.3, ease: "power3.in" });
//     }
//   }, [isOpen]);

//   useEffect(() => { setIsOpen(false); }, [pathname]);

//   useEffect(() => {
//     const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && isOpen) setIsOpen(false); };
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [isOpen]);

//   return (
//     <>
//       <header 
//         className={clsx(
//           "fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b transition-colors duration-300",
//           isContact ? "bg-[#0F1115]/80 border-white/10" : "bg-background/90 border-border"
//         )}
//       >
//         <div className="max-w-7xl mx-auto px-6 h-16 sm:h-20 flex items-center justify-between">
          
//           <div className="flex items-center gap-4">
//             <Link 
//               href="/" 
//               className={clsx(
//                 "text-xl font-bold tracking-tight group transition-colors",
//                 isContact ? "text-[#FAFAF8]" : "text-foreground"
//               )}
//             >
//               {PERSONAL_INFO.title}
//               <span className="text-primary transition-opacity">.</span>
//             </Link>
            
//             {/* Command Palette Hint */}
//             <div 
//               className={clsx(
//                 "hidden sm:flex items-center gap-1.5 px-2 py-1 rounded border text-xs font-mono shadow-subtle select-none transition-colors",
//                 isContact ? "border-white/10 bg-white/5 text-[#A1A1AA]" : "border-border bg-card text-muted-foreground"
//               )}
//             >
//               <Command size={12} /> 
//             </div>
//           </div>

//           <nav className="hidden md:flex items-center gap-1">
//             {NAVIGATION.map((item) => {
//               const isActive = pathname === item.path;
//               return (
//                 <Link
//                   key={item.name}
//                   href={item.path}
//                   className={clsx(
//                     "relative px-4 py-2 text-sm font-medium rounded-full transition-all",
//                     isActive
//                       ? (isContact ? "text-primary bg-white/10" : "text-primary bg-signal-soft")
//                       : (isContact ? "text-[#A1A1AA] hover:text-[#FAFAF8] hover:bg-white/5" : "text-muted-foreground hover:text-foreground hover:bg-secondary")
//                   )}
//                 >
//                   {item.name}
//                 </Link>
//               );
//             })}
//           </nav>

//           <div className="flex items-center gap-3">
//             <a
//               href={PERSONAL_INFO.resumeUrl}
//               download
//               className={clsx(
//                 "hidden md:inline-flex items-center gap-2 px-4 py-2 border text-sm font-medium rounded-full transition-colors shadow-subtle",
//                 isContact ? "bg-white/5 hover:bg-white/10 border-white/10 text-[#FAFAF8]" : "bg-card hover:bg-secondary border-border text-foreground"
//               )}
//             >
//               <Download size={14} />
//               Resume
//             </a>
//             <Link
//               href="/contact"
//               className={clsx(
//                 "hidden md:inline-flex items-center px-4 py-2 bg-primary hover:bg-primary/90 text-sm font-semibold rounded-full transition-colors shadow-subtle",
//                 isContact ? "text-white" : "text-primary-foreground"
//               )}
//             >
//               Hire Me
//             </Link>
//             <button
//               className={clsx(
//                 "md:hidden p-2 rounded-lg transition-colors",
//                 isContact ? "text-[#FAFAF8] hover:bg-white/5" : "text-foreground hover:bg-secondary"
//               )}
//               onClick={() => setIsOpen(!isOpen)}
//               aria-label={isOpen ? "Close menu" : "Open menu"}
//             >
//               {isOpen ? <X size={20} /> : <Menu size={20} />}
//             </button>
//           </div>
//         </div>
//       </header>

//       <div
//         ref={menuRef}
//         className={clsx(
//           "fixed inset-0 top-16 sm:top-20 backdrop-blur-2xl z-40 flex flex-col items-center justify-center gap-6 transition-colors duration-300",
//           isContact ? "bg-[#0F1115]/95" : "bg-background/98",
//           !isOpen && "pointer-events-none"
//         )}
//         style={{ transform: "translateY(-100%)", opacity: 0 }}
//       >
//         {NAVIGATION.map((item) => {
//           const isActive = pathname === item.path;
//           return (
//             <Link
//               key={item.name}
//               href={item.path}
//               onClick={() => setIsOpen(false)}
//               className={clsx(
//                 "text-3xl font-bold tracking-tight transition-colors",
//                 isActive 
//                   ? "text-primary" 
//                   : (isContact ? "text-[#FAFAF8] hover:text-[#A1A1AA]" : "text-foreground hover:text-muted-foreground")
//               )}
//             >
//               {item.name}
//             </Link>
//           );
//         })}
//         <Link
//           href="/contact"
//           onClick={() => setIsOpen(false)}
//           className="mt-6 px-8 py-3 bg-primary text-white font-semibold rounded-full text-lg shadow-subtle"
//         >
//           Hire Me
//         </Link>
//         <a
//           href={PERSONAL_INFO.resumeUrl}
//           download
//           onClick={() => setIsOpen(false)}
//           className={clsx(
//             "inline-flex items-center gap-2 px-8 py-3 border font-bold rounded-full text-lg transition-colors",
//             isContact ? "bg-white/5 border-white/10 text-[#FAFAF8]" : "bg-secondary border-border text-foreground"
//           )}
//         >
//           <Download size={18} />
//           Resume
//         </a>
//       </div>
//     </>
//   );
// }
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION, PERSONAL_INFO } from "@/lib/constants";
import { Download, Menu, X, Command } from "lucide-react";
import gsap from "gsap";
import clsx from "clsx";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  const isContact = pathname === "/contact";

  useEffect(() => {
    if (!menuRef.current) return;
    if (!initialized.current) {
      gsap.set(menuRef.current, { y: "-100%", opacity: 0 });
      initialized.current = true;
      return;
    }
    if (isOpen) {
      gsap.to(menuRef.current, { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" });
    } else {
      gsap.to(menuRef.current, { y: "-100%", opacity: 0, duration: 0.3, ease: "power3.in" });
    }
  }, [isOpen]);

  // Safely close menu on route change without triggering synchronous update errors
  useEffect(() => { 
    const timer = setTimeout(() => setIsOpen(false), 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && isOpen) setIsOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <>
      <header className={clsx("fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b transition-colors duration-300", isContact ? "bg-[#0F1115]/80 border-white/10" : "bg-background/90 border-border")}>
        <div className="max-w-7xl mx-auto px-6 h-16 sm:h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className={clsx("text-xl font-bold tracking-tight group transition-colors", isContact ? "text-[#FAFAF8]" : "text-foreground")}>
              {PERSONAL_INFO.title}<span className="text-primary transition-opacity">.</span>
            </Link>
            <div className={clsx("hidden sm:flex items-center gap-1.5 px-2 py-1 rounded border text-xs font-mono shadow-subtle select-none transition-colors", isContact ? "border-white/10 bg-white/5 text-[#A1A1AA]" : "border-border bg-card text-muted-foreground")}>
              <Command size={12} /> K
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-1">
            {NAVIGATION.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link key={item.name} href={item.path} className={clsx("relative px-4 py-2 text-sm font-medium rounded-full transition-all", isActive ? (isContact ? "text-primary bg-white/10" : "text-primary bg-signal-soft") : (isContact ? "text-[#A1A1AA] hover:text-[#FAFAF8] hover:bg-white/5" : "text-muted-foreground hover:text-foreground hover:bg-secondary"))}>
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3">
            <a href={PERSONAL_INFO.resumeUrl} download className={clsx("hidden md:inline-flex items-center gap-2 px-4 py-2 border text-sm font-medium rounded-full transition-colors shadow-subtle", isContact ? "bg-white/5 hover:bg-white/10 border-white/10 text-[#FAFAF8]" : "bg-card hover:bg-secondary border-border text-foreground")}>
              <Download size={14} /> Resume
            </a>
            <Link href="/contact" className={clsx("hidden md:inline-flex items-center px-4 py-2 bg-primary hover:bg-primary/90 text-sm font-semibold rounded-full transition-colors shadow-subtle", isContact ? "text-white" : "text-primary-foreground")}>
              Hire Me
            </Link>
            <button className={clsx("md:hidden p-2 rounded-lg transition-colors", isContact ? "text-[#FAFAF8] hover:bg-white/5" : "text-foreground hover:bg-secondary")} onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? "Close menu" : "Open menu"}>
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div ref={menuRef} className={clsx("fixed inset-0 top-16 sm:top-20 backdrop-blur-2xl z-40 flex flex-col items-center justify-center gap-6 transition-colors duration-300", isContact ? "bg-[#0F1115]/95" : "bg-background/98", !isOpen && "pointer-events-none")} style={{ transform: "translateY(-100%)", opacity: 0 }}>
        {NAVIGATION.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link key={item.name} href={item.path} onClick={() => setIsOpen(false)} className={clsx("text-3xl font-bold tracking-tight transition-colors", isActive ? "text-primary" : (isContact ? "text-[#FAFAF8] hover:text-[#A1A1AA]" : "text-foreground hover:text-muted-foreground"))}>
              {item.name}
            </Link>
          );
        })}
        <Link href="/contact" onClick={() => setIsOpen(false)} className="mt-6 px-8 py-3 bg-primary text-white font-semibold rounded-full text-lg shadow-subtle">Hire Me</Link>
        <a href={PERSONAL_INFO.resumeUrl} download onClick={() => setIsOpen(false)} className={clsx("inline-flex items-center gap-2 px-8 py-3 border font-bold rounded-full text-lg transition-colors", isContact ? "bg-white/5 border-white/10 text-[#FAFAF8]" : "bg-secondary border-border text-foreground")}>
          <Download size={18} /> Resume
        </a>
      </div>
    </>
  );
}