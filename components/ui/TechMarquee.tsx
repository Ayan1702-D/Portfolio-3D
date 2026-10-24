"use client";

import { useSyncExternalStore } from "react";
import { PERSONAL_INFO } from "@/lib/constants";

const subscribe = (callback: () => void) => {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};
const getSnapshot = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getServerSnapshot = () => false;

export default function TechMarquee() {
  const reduceMotion = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const items = PERSONAL_INFO.strongestSkills;

  if (reduceMotion) {
    return <div className="w-full border-y border-border bg-card py-4"><div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-x-6 gap-y-3">{items.map((item) => <div key={item} className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /><span className="text-sm font-medium text-foreground">{item}</span></div>)}</div></div>;
  }

  return <div className="w-full border-y border-border bg-card overflow-hidden py-4" aria-label="Core technologies"><div className="w-max flex items-center animate-marquee hover:[animation-play-state:paused]">{[...items, ...items].map((item, i) => <div key={`${item}-${i}`} className="flex items-center gap-2 px-6" aria-hidden={i >= items.length}><span className="w-1.5 h-1.5 rounded-full bg-primary" /><span className="text-sm font-medium text-foreground whitespace-nowrap">{item}</span></div>)}</div></div>;
}
