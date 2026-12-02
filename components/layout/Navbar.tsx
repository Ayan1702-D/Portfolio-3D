"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from "framer-motion";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { NAVIGATION, PERSONAL_INFO } from "@/lib/constants";

export default function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const expansion = useTransform(scrollY, [0, 160], [0, 1], {
    clamp: true,
    ease: (progress) => progress * progress * (3 - 2 * progress),
  });
  const glassProgress = useTransform(scrollY, [0, 120], [0, 1], { clamp: true });
  const frameStyle: MotionStyle & {
    "--nav-expansion": number | typeof expansion;
    "--nav-glass-progress": typeof glassProgress;
  } = {
    "--nav-expansion": reduceMotion ? 0 : expansion,
    "--nav-glass-progress": glassProgress,
  };
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setIsOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <>
      <motion.header className="nav-frame" style={frameStyle}>
        <div className="nav-bar">
          <Link href="/" className="nav-brand" style={{ display: "inline-flex", alignItems: "center", gap: 10, width: "max-content", whiteSpace: "nowrap" }} aria-label="Ayan Pathak home" onClick={() => setIsOpen(false)}>
            <span className="brand-avatar">AP</span>
            <span className="brand-copy"><strong>{PERSONAL_INFO.title}</strong><small>AI / ML ENGINEER</small></span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {NAVIGATION.map((item) => {
              const active = pathname === item.path;
              return <Link key={item.path} href={item.path} aria-current={active ? "page" : undefined} className={active ? "nav-item is-active" : "nav-item"}>
                {active && <motion.span className="nav-active-pill" layoutId={reduceMotion ? undefined : "nav-active-pill"} transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="nav-item-label">{item.name}</span>
              </Link>;
            })}
          </nav>

          <div className="nav-right">
            <a href={PERSONAL_INFO.resumeUrl} download className="nav-resume" aria-label="Download résumé"><ArrowDownToLine size={15} aria-hidden="true"/><span>Résumé</span></a>
            <Link href="/contact" className="nav-contact">Let&apos;s talk <ArrowUpRight size={15}/></Link>
            <button className="nav-menu-button" type="button" onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? "Close navigation" : "Open navigation"} aria-expanded={isOpen}>{isOpen ? <X size={19}/> : <Menu size={19}/>}</button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && <>
          <motion.button type="button" className="nav-mobile-backdrop" aria-label="Close menu" onClick={() => setIsOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.div
            className="nav-mobile-panel"
            style={{ transformOrigin: "top center" }}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -14, scale: .96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={reduceMotion ? { duration: .12 } : {
              type: "spring",
              stiffness: 380,
              damping: 19,
              opacity: { duration: .14 },
            }}
            exit={reduceMotion ? { opacity: 0, transition: { duration: .12 } } : {
              opacity: 0,
              y: -6,
              scale: .99,
              transition: { duration: .14, ease: "easeIn" },
            }}
          >
            <p className="mobile-panel-label">EXPLORE</p>
            <nav aria-label="Mobile navigation">{NAVIGATION.map((item, index) => <Link key={item.path} href={item.path} aria-current={pathname === item.path ? "page" : undefined} className={pathname === item.path ? "mobile-nav-item current" : "mobile-nav-item"} onClick={() => setIsOpen(false)}><span className="mobile-nav-number">0{index + 1}</span><span>{item.name}</span><ArrowRight size={16}/></Link>)}</nav>
            <div className="mobile-panel-footer"><span><i/> Available for opportunities</span><a href={PERSONAL_INFO.resumeUrl} download><ArrowDownToLine size={15}/> Download résumé</a></div>
          </motion.div>
        </>}
      </AnimatePresence>

      <style jsx global>{`
        .nav-frame {
          position: fixed;
          z-index: 60;
          --nav-gutter: clamp(8px, 2vw, 24px);
          inset: 8px max(
            calc(12px + var(--nav-gutter) * (1 - var(--nav-expansion, 0))),
            calc((100% - 1248px) / 2 + 24px * (1 - var(--nav-expansion, 0)))
          ) auto;
          border: 1px solid #e5dfd6;
          border-radius: 12px;
          background: #fffdf9;
          isolation: isolate;
        }
        @supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
          .nav-frame {
            background-color: rgb(255 253 249 / calc(.88 - .22 * var(--nav-glass-progress, 0)));
            -webkit-backdrop-filter: blur(18px) saturate(125%);
            backdrop-filter: blur(18px) saturate(125%);
          }
        }
        .nav-frame::before {
          content: "";
          position: absolute;
          z-index: -1;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          background: linear-gradient(105deg, transparent 25%, rgb(250 93 0 / .09) 49%, transparent 73%) 0 0 / 220% 100%;
        }
        @media (prefers-reduced-motion: no-preference) {
          .nav-frame::before { animation: nav-glass-light 12s ease-in-out infinite alternate; }
          .brand-avatar, .nav-contact svg, .nav-resume svg { transition: transform .22s ease; }
          .nav-brand:hover .brand-avatar, .nav-brand:focus-visible .brand-avatar { transform: rotate(-6deg); }
          .nav-contact:hover svg, .nav-contact:focus-visible svg { transform: translate(2px, -2px); }
          .nav-resume:hover svg, .nav-resume:focus-visible svg { transform: translateY(2px); }
        }
        @keyframes nav-glass-light { to { background-position: 100% 0; } }
        .nav-bar { position: relative; pointer-events: auto; width: min(1200px,calc(100% - 48px)); height: 72px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 0; }
        .nav-brand { min-width: 0; display: inline-flex; align-items: center; gap: 10px; width: max-content; }
        .brand-avatar { display: grid; place-items: center; width: 36px; height: 36px; flex: 0 0 auto; border: 1px solid #e5dfd6; border-radius: 8px; color: #1d1e1c; background: #f6f2eb; font-family: var(--font-display), sans-serif; font-size: 12px; font-weight: 700; letter-spacing: -.04em; }
        .brand-copy { display: grid; gap: 2px; }.brand-copy strong { color: #1d1e1c; font-family: var(--font-display), sans-serif; font-size: 14px; font-weight: 700; letter-spacing: -.03em; }.brand-copy small { color: rgba(29,30,28,.58); font-size: 10px; font-weight: 600; letter-spacing: .08em; }
        .nav-links { position: absolute; left: 50%; transform: translateX(-50%); display: flex; align-items: center; gap: 4px; padding: 0; border: 0; border-radius: 0; background: transparent; }
        .nav-item { position: relative; display: inline-flex; justify-content: center; align-items: center; min-width: 78px; height: 72px; padding: 0 12px; color: rgba(29,30,28,.62); font-size: 14px; font-weight: 500; transition: color .15s; }.nav-item:hover { color: #1d1e1c; }.nav-item.is-active { color: #1d1e1c; }.nav-active-pill { position: absolute; inset: auto 12px 0; height: 2px; border: 0; border-radius: 0; background: #fa5d00; }.nav-item-label { position: relative; z-index: 1; }
        .nav-right { display: flex; flex-shrink: 0; justify-content: flex-end; align-items: center; gap: 8px; white-space: nowrap; }.nav-resume { display: inline-flex; flex: 0 0 auto; align-items: center; gap: 7px; padding: 8px 10px; border-radius: 8px; color: #1d1e1c; font-size: 13px; font-weight: 500; white-space: nowrap; transition: background .15s; }.nav-resume:hover { background: #f6f2eb; }.nav-resume svg { color: #fa5d00; }
        .nav-contact { display: inline-flex; flex: 0 0 auto; justify-content: center; align-items: center; gap: 8px; height: 40px; padding: 0 14px; border-radius: 8px; color: white; background: #fa5d00; font-size: 14px; font-weight: 600; white-space: nowrap; transition: background .15s; }.nav-contact:hover { background: #e04f00; }.nav-contact svg { flex: 0 0 auto; }
        .nav-menu-button { display: none; width: 40px; height: 40px; place-items: center; border: 1px solid #e5dfd6; border-radius: 8px; color: #1d1e1c; background: #fffdf9; }
        .nav-mobile-backdrop { position: fixed; z-index: 59; inset: 0; width: 100%; height: 100%; border: 0; background: rgba(29,30,28,.18); }
        .nav-mobile-panel { position: fixed; z-index: 61; top: 84px; left: 14px; right: 14px; padding: 18px; border: 1px solid #e5dfd6; border-radius: 10px; background: #fffdf9; }
        .mobile-panel-label { margin-bottom: 8px; color: rgba(29,30,28,.55); font-size: 11px; font-weight: 600; letter-spacing: .12em; }.mobile-nav-item { display: grid; grid-template-columns: 33px 1fr 18px; align-items: center; gap: 9px; min-height: 52px; border-bottom: 1px solid #e5dfd6; color: #1d1e1c; font-size: 17px; font-weight: 600; letter-spacing: -.03em; }.mobile-nav-number { color: rgba(29,30,28,.45); font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }.mobile-nav-item svg { color: rgba(29,30,28,.4); }.mobile-nav-item.current { color: #fa5d00; }.mobile-nav-item.current svg { color: #fa5d00; }
        .mobile-panel-footer { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 13px; padding-top: 16px; color: rgba(29,30,28,.62); font-size: 12px; }.mobile-panel-footer span,.mobile-panel-footer a { display: inline-flex; align-items: center; gap: 7px; }.mobile-panel-footer i { width: 7px; height: 7px; background: #fa5d00; }.mobile-panel-footer a { color: #fa5d00; font-weight: 600; }
        .nav-bar, .nav-item { height: 62px; }
        .nav-bar { width: min(1160px, calc(100vw - 48px), calc(100% - 20px)); }
        .nav-contact { color: #1d1e1c; }
        .nav-contact:hover { background: #ff782c; }
        @supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
          .nav-mobile-panel {
            background-color: rgb(255 253 249 / .86);
            -webkit-backdrop-filter: blur(20px) saturate(135%);
            backdrop-filter: blur(20px) saturate(135%);
          }
        }
        @media (max-width: 960px) { .nav-links { display: none; }.nav-right { margin-left: auto; }.nav-menu-button { display: grid; }.nav-contact { display: none; } }
        .nav-frame { border-color: #d9d0c4; }
        .nav-contact, .nav-resume, .nav-menu-button { min-height: 44px; }
        .nav-menu-button { min-width: 44px; }
        @media (prefers-contrast: more) {
          .nav-frame, .nav-mobile-panel { background-color: #fffdf9; }
        }
        @media (max-width: 480px) {
          .nav-bar { width: calc(100% - 20px); height: 64px; gap: 8px; }
          .brand-avatar { border-radius: 12px; }
          .brand-copy strong { font-size: 12px; }
          .brand-copy small { display: none; }
          .nav-right { gap: 6px; }
          .nav-resume {
            justify-content: center;
            gap: 5px;
            padding-inline: 8px;
            border: 1px solid #e5dfd6;
            background: #fffdf9;
            font-size: 12px;
            font-weight: 600;
          }
        }
      `}</style>
    </>
  );
}
