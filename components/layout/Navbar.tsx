"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { NAVIGATION, PERSONAL_INFO } from "@/lib/constants";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setIsOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <>
      <header className="nav-frame">
        <div className="nav-bar">
          <Link href="/" className="nav-brand" style={{ display: "inline-flex", alignItems: "center", gap: 10, width: "max-content", whiteSpace: "nowrap" }} aria-label="Ayan Pathak home" onClick={() => setIsOpen(false)}>
            <span className="brand-avatar">AP</span>
            <span className="brand-copy"><strong>{PERSONAL_INFO.title}</strong><small>AI / ML ENGINEER</small></span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {NAVIGATION.map((item) => {
              const active = pathname === item.path;
              return <Link key={item.path} href={item.path} aria-current={active ? "page" : undefined} className={active ? "nav-item is-active" : "nav-item"}>
                {active && <motion.span className="nav-active-pill" layoutId="nav-active-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="nav-item-label">{item.name}</span>
              </Link>;
            })}
          </nav>

          <div className="nav-right">
            <a href={PERSONAL_INFO.resumeUrl} download className="nav-resume"><ArrowDownToLine size={15}/><span>Resume</span></a>
            <Link href="/contact" className="nav-contact">Let&apos;s talk <ArrowUpRight size={15}/></Link>
            <button className="nav-menu-button" type="button" onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? "Close navigation" : "Open navigation"} aria-expanded={isOpen}>{isOpen ? <X size={19}/> : <Menu size={19}/>}</button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && <>
          <motion.button type="button" className="nav-mobile-backdrop" aria-label="Close menu" onClick={() => setIsOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.div className="nav-mobile-panel" initial={{ opacity: 0, y: -12, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: .98 }} transition={{ duration: .2, ease: "easeOut" }}>
            <p className="mobile-panel-label">EXPLORE</p>
            <nav aria-label="Mobile navigation">{NAVIGATION.map((item, index) => <Link key={item.path} href={item.path} aria-current={pathname === item.path ? "page" : undefined} className={pathname === item.path ? "mobile-nav-item current" : "mobile-nav-item"} onClick={() => setIsOpen(false)}><span className="mobile-nav-number">0{index + 1}</span><span>{item.name}</span><ArrowRight size={16}/></Link>)}</nav>
            <div className="mobile-panel-footer"><span><i/> Available for opportunities</span><a href={PERSONAL_INFO.resumeUrl} download><ArrowDownToLine size={15}/> Download résumé</a></div>
          </motion.div>
        </>}
      </AnimatePresence>

      <style jsx global>{`
        .nav-frame { position: fixed; z-index: 60; top: 0; left: 0; right: 0; padding: 0; border-bottom: 1px solid rgba(224,228,238,.78); background: rgba(255,255,255,.88); backdrop-filter: blur(18px); }
        .nav-bar { position: relative; pointer-events: auto; width: min(1200px,calc(100% - 48px)); height: 76px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 0; }
        .nav-brand { min-width: 0; display: inline-flex; align-items: center; gap: 10px; width: max-content; }
        .brand-avatar { display: grid; place-items: center; width: 38px; height: 38px; flex: 0 0 auto; border-radius: 13px; color: white; background: linear-gradient(145deg,#8284f7,#5355d7); box-shadow: inset 0 1px rgba(255,255,255,.38),0 5px 13px rgba(87,89,212,.18); font-size: 11px; font-weight: 800; letter-spacing: -.06em; }
        .brand-copy { display: grid; gap: 3px; }.brand-copy strong { color: #202a3b; font-size: 14px; font-weight: 800; letter-spacing: -.035em; }.brand-copy small { color: #8b94a5; font-size: 8px; font-weight: 750; letter-spacing: .13em; }
        .nav-links { position: absolute; left: 50%; transform: translateX(-50%); display: flex; align-items: center; gap: 10px; padding: 0; border: 0; border-radius: 0; background: transparent; }
        .nav-item { position: relative; display: inline-flex; justify-content: center; align-items: center; min-width: 78px; height: 76px; padding: 0 12px; color: #737d8e; font-size: 13px; font-weight: 600; transition: color .2s; }.nav-item:hover { color: #273247; }.nav-item.is-active { color: #4e50c9; }.nav-active-pill { position: absolute; inset: auto 12px 0; height: 2px; border: 0; border-radius: 3px 3px 0 0; background: #5b5de6; box-shadow: none; }.nav-item-label { position: relative; z-index: 1; }
        .nav-right { display: flex; flex-shrink: 0; justify-content: flex-end; align-items: center; gap: 10px; white-space: nowrap; }.nav-resume { display: inline-flex; flex: 0 0 auto; align-items: center; gap: 7px; padding: 11px 12px; border-radius: 9px; color: #667286; font-size: 12px; font-weight: 650; white-space: nowrap; transition: background .2s,color .2s; }.nav-resume:hover { color: #303b50; background: #f3f4f8; }.nav-resume svg { color: #7779e8; }
        .nav-contact { display: inline-flex; flex: 0 0 auto; justify-content: center; align-items: center; gap: 8px; height: 44px; padding: 0 17px; border-radius: 10px; color: white; background: #5557d7; box-shadow: 0 5px 12px rgba(91,93,230,.16); font-size: 13px; font-weight: 700; white-space: nowrap; transition: transform .2s,background .2s,box-shadow .2s; }.nav-contact:hover { transform: translateY(-1px); background: #484acb; box-shadow: 0 8px 16px rgba(91,93,230,.22); }.nav-contact svg { opacity: .78; flex: 0 0 auto; }
        .nav-menu-button { display: none; width: 42px; height: 42px; place-items: center; border: 1px solid #e5e8ef; border-radius: 12px; color: #354054; background: white; }
        .nav-mobile-backdrop { position: fixed; z-index: 59; inset: 0; width: 100%; height: 100%; border: 0; background: rgba(20,27,42,.14); backdrop-filter: blur(3px); }
        .nav-mobile-panel { position: fixed; z-index: 61; top: 91px; left: 14px; right: 14px; padding: 22px; border: 1px solid #e4e8f0; border-radius: 19px; background: rgba(255,255,255,.97); box-shadow: 0 22px 60px -25px rgba(21,31,53,.3); backdrop-filter: blur(22px); }
        .mobile-panel-label { margin-bottom: 8px; color: #929bad; font-size: 8px; font-weight: 800; letter-spacing: .16em; }.mobile-nav-item { display: grid; grid-template-columns: 33px 1fr 18px; align-items: center; gap: 9px; min-height: 52px; border-bottom: 1px solid #eef0f4; color: #394457; font-size: 17px; font-weight: 700; letter-spacing: -.035em; }.mobile-nav-number { color: #98a0ae; font-size: 9px; font-weight: 750; letter-spacing: .08em; }.mobile-nav-item svg { color: #a0a7b4; }.mobile-nav-item.current { color: #5456d7; }.mobile-nav-item.current svg { color: #6567e4; }
        .mobile-panel-footer { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 13px; padding-top: 18px; color: #7c8799; font-size: 9px; }.mobile-panel-footer span,.mobile-panel-footer a { display: inline-flex; align-items: center; gap: 7px; }.mobile-panel-footer i { width: 6px; height: 6px; border-radius: 50%; background: #43a779; box-shadow: 0 0 0 3px rgba(67,167,121,.12); }.mobile-panel-footer a { color: #5557d5; font-weight: 750; }
        @media (max-width: 900px) { .nav-links { display: none; }.nav-right { margin-left: auto; }.nav-menu-button { display: grid; }.nav-contact { display: none; } }
        @media (max-width: 480px) { .nav-bar { width: calc(100% - 28px); height: 64px; gap: 8px; }.brand-avatar { width: 36px; height: 36px; border-radius: 12px; }.brand-copy strong { font-size: 12px; }.brand-copy small { font-size: 6px; }.nav-resume { padding: 9px; }.nav-resume span { display: none; }.nav-right { gap: 4px; }.nav-menu-button { width: 39px; height: 39px; } }
      `}</style>
    </>
  );
}
