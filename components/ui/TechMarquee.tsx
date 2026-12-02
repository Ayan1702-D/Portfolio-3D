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

function TechBubble({ label }: { label: string }) {
  return (
    <span className="tech-bubble">
      <span className="tech-bubble-dot" aria-hidden="true" />
      {label}
    </span>
  );
}

export default function TechMarquee() {
  const reduceMotion = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const items = PERSONAL_INFO.strongestSkills;

  if (reduceMotion) {
    return <div className="w-full border-y border-border bg-card py-4" aria-label="Core technologies"><div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3 px-4">{items.map((item) => <TechBubble key={item} label={item} />)}</div></div>;
  }

  return (
    <div className="tech-marquee w-full border-y border-border bg-card overflow-hidden py-4" aria-label="Core technologies">
      <div className="tech-marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className="tech-marquee-group flex shrink-0 items-center justify-around">
            {items.map((item) => (
              <TechBubble key={item} label={item} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
