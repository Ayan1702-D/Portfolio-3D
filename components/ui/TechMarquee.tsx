"use client";

import { useEffect, useState } from "react";
import { PERSONAL_INFO } from "@/lib/constants";

export default function TechMarquee() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const items = PERSONAL_INFO.strongestSkills;

  if (reduceMotion) {
    return (
      <div className="w-full border-y border-border bg-card py-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-x-6 gap-y-3">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="text-sm font-medium text-foreground">{item}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full border-y border-border bg-card overflow-hidden py-4">
      {/* 
        Container doubled in width holding two identical lists.
        Translates from 0 to -50% to create a seamless loop. 
      */}
      <div className="w-max flex items-center animate-marquee hover:[animation-play-state:paused]">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-2 px-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-sm font-medium text-foreground whitespace-nowrap">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}