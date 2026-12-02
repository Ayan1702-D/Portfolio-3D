"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { BarChart3, Clock3, Layers3 } from "lucide-react";

export type SheetRow = {
  id: string;
  index: string;
  title: string;
  category: string;
  status: string;
};

export type FocusPreview = {
  number: string;
  title: string;
  text: string;
};

export type SignalPreview = {
  label: string;
  count: string;
};

const TABS = [
  { id: "sheet", label: "Project index", icon: Clock3 },
  { id: "focus", label: "Practice", icon: Layers3 },
  { id: "signals", label: "Fields", icon: BarChart3 },
] as const;

type TabId = (typeof TABS)[number]["id"];

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function formatElapsed(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function mumbaiClock(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const read = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "00";
  return `${read("hour")}:${read("minute")}:${read("second")}`;
}

export default function FeatureBoard({
  rows,
  focus,
  signals,
  total,
}: {
  rows: SheetRow[];
  focus: FocusPreview[];
  signals: SignalPreview[];
  total: string;
}) {
  const [active, setActive] = useState<TabId>("sheet");
  const [clock, setClock] = useState("00:00:00");
  const [elapsed, setElapsed] = useState("00:00:00");

  useEffect(() => {
    const started = Date.now();
    const tick = () => {
      setClock(mumbaiClock(new Date()));
      setElapsed(formatElapsed(Math.floor((Date.now() - started) / 1000)));
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const key = event.key;
    if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "Home" && key !== "End") return;
    event.preventDefault();
    const nextIndex =
      key === "ArrowRight" ? (index + 1) % TABS.length :
      key === "ArrowLeft" ? (index - 1 + TABS.length) % TABS.length :
      key === "Home" ? 0 : TABS.length - 1;
    const next = TABS[nextIndex];
    setActive(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <div className="feature-board">
      <div className="feature-tabs" role="tablist" aria-label="Portfolio previews">
        {TABS.map((tab, index) => {
          const Icon = tab.icon;
          const selected = active === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              className={selected ? "feature-tab is-active" : "feature-tab"}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <Icon size={16} strokeWidth={1.75} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="feature-stage">
        <div
          id="panel-sheet"
          role="tabpanel"
          aria-labelledby="tab-sheet"
          aria-hidden={active !== "sheet"}
          className={active === "sheet" ? "feature-panel is-shown" : "feature-panel"}
        >
          <header className="sheet-head">
            <div>
              <p className="sheet-kicker">Selected archive</p>
              <p className="sheet-title">Projects, indexed</p>
            </div>
            <div className="sheet-clock">
              <span>Mumbai</span>
              <strong className="tabular">{clock}</strong>
            </div>
          </header>
          <ul className="sheet-rows">
            {rows.map((row) => (
              <li key={row.id}>
                <span className="sheet-index tabular">{row.index}</span>
                <span className="sheet-name">{row.title}</span>
                <span className="sheet-cat">{row.category}</span>
                <span className="sheet-status">{row.status}</span>
              </li>
            ))}
          </ul>
          <footer className="sheet-foot">
            <span>Session open</span>
            <strong className="tabular">{elapsed}</strong>
          </footer>
        </div>

        <div
          id="panel-focus"
          role="tabpanel"
          aria-labelledby="tab-focus"
          aria-hidden={active !== "focus"}
          className={active === "focus" ? "feature-panel is-shown" : "feature-panel"}
        >
          <header className="sheet-head">
            <div>
              <p className="sheet-kicker">Practice</p>
              <p className="sheet-title">How I approach the work</p>
            </div>
            <div className="sheet-clock">
              <span>Areas</span>
              <strong className="tabular">{pad(focus.length)}</strong>
            </div>
          </header>
          <ul className="focus-preview">
            {focus.map((item) => (
              <li key={item.number}>
                <span className="tabular">{item.number}</span>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <footer className="sheet-foot">
            <span>Working rhythm</span>
            <strong>Research, build, ship</strong>
          </footer>
        </div>

        <div
          id="panel-signals"
          role="tabpanel"
          aria-labelledby="tab-signals"
          aria-hidden={active !== "signals"}
          className={active === "signals" ? "feature-panel is-shown" : "feature-panel"}
        >
          <header className="sheet-head">
            <div>
              <p className="sheet-kicker">Fields</p>
              <p className="sheet-title">The shape of the archive</p>
            </div>
            <div className="sheet-clock">
              <span>On file</span>
              <strong className="tabular">{total}</strong>
            </div>
          </header>
          <ul className="signal-rows">
            {signals.map((signal) => (
              <li key={signal.label}>
                <span>{signal.label}</span>
                <strong className="tabular">{signal.count}</strong>
              </li>
            ))}
          </ul>
          <footer className="sheet-foot">
            <span>Mumbai</span>
            <strong className="tabular">{clock}</strong>
          </footer>
        </div>
      </div>
    </div>
  );
}
