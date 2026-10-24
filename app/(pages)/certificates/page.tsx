"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Award, BadgeCheck, ExternalLink, Trophy, Zap } from "lucide-react";
import { PERSONAL_INFO } from "@/lib/constants";

interface Certificate { id: string; title: string; issuer: string; date: string; credentialId?: string; verifyUrl?: string; category: "data" | "ai" | "competition"; icon: typeof Award; highlight: string; }
const CERTIFICATES: Certificate[] = [
  { id: "1", title: "Decoding Data: Insights & Impact through Analytics 2025–26", issuer: "IBM SkillsBuild", date: "July 5, 2025", credentialId: "PLAN-8A8FBB92E28B", category: "data", icon: BadgeCheck, highlight: "Analytics" },
  { id: "2", title: "Data Analysis with Python (DA0101EN)", issuer: "IBM SkillsBuild", date: "July 4, 2025", credentialId: "DA0101EN",category: "data", icon: BadgeCheck, highlight: "Python & Data" },
  { id: "3", title: "Big Data 101 (BD0101EN)", issuer: "IBM SkillsBuild", date: "July 5, 2025", credentialId: "BD0101EN",category: "data", icon: BadgeCheck, highlight: "Big Data" },
  { id: "4", title: "Foundation Course on Green Skills and Artificial Intelligence", issuer: "Edunet Foundation × AICTE × Shell India", date: "March 2025", credentialId: "S4F25_147870", category: "ai", icon: Zap, highlight: "AI & Green Tech" },
  { id: "5", title: "CODE-A-THON 2026 — Finalist", issuer: "Vidyalankar Institute of Technology, Mumbai", date: "January 31, 2026", category: "competition", icon: Trophy, highlight: "ALGORHYTHM ’26 Hackathon" },
];
const FILTERS = [{ id: "all", label: "All credentials" }, { id: "data", label: "Data" }, { id: "ai", label: "AI & technology" }, { id: "competition", label: "Competitions" }] as const;
type Filter = typeof FILTERS[number]["id"];
const CATEGORY_LABELS = { data: "Data analytics", ai: "AI & emerging tech", competition: "Competition" };

export default function Certificates() {
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const filtered = useMemo(() => activeFilter === "all" ? CERTIFICATES : CERTIFICATES.filter((cert) => cert.category === activeFilter), [activeFilter]);
  const dataCount = CERTIFICATES.filter((cert) => cert.category === "data").length;
  const verifiedCount = CERTIFICATES.filter((cert) => cert.verifyUrl).length;

  return (
    <div className="credentials-page">
      <section className="credentials-hero">
        <div className="credentials-hero-inner site-container"><div>
          <p className="eyebrow">LEARNING IN PRACTICE</p>
          <h1>Proof of progress<span>.</span></h1>
          <p className="credentials-lead">Credentials and milestones earned while building a foundation in data, AI, and software engineering.</p>
          <div className="credentials-actions"><a className="button button-primary" href={PERSONAL_INFO.resumeUrl} download>View résumé <ArrowUpRight size={16}/></a><Link className="text-link" href="/contact">Get in touch <ArrowUpRight size={16}/></Link></div>
        </div><div className="credentials-summary"><div className="summary-top"><span className="summary-icon"><Award size={21}/></span><span className="eyebrow">LEARNING LOG</span></div><strong>{CERTIFICATES.length.toString().padStart(2,"0")}</strong><p>credentials & milestones</p><div className="summary-rule"/><div className="summary-foot"><span>{verifiedCount} credentials with online verification</span><span className="summary-live"><i/> Updated</span></div></div></div>
      </section>

      <section className="credentials-content site-container">
        <div className="credential-stats"><article><span className="credential-stat-value">{dataCount.toString().padStart(2,"0")}</span><span>Data analytics</span></article><article><span className="credential-stat-value">{CERTIFICATES.filter((cert)=>cert.category === "ai").length.toString().padStart(2,"0")}</span><span>AI & technology</span></article><article><span className="credential-stat-value">{CERTIFICATES.filter((cert)=>cert.category === "competition").length.toString().padStart(2,"0")}</span><span>Competitions</span></article></div>
        <div className="credentials-toolbar"><div><p className="eyebrow">THE COLLECTION</p><h2>Learning milestones</h2></div><div className="credential-filters" aria-label="Filter credentials">{FILTERS.map((filter) => <button key={filter.id} type="button" onClick={() => setActiveFilter(filter.id)} className={activeFilter === filter.id ? "credential-filter active" : "credential-filter"} aria-pressed={activeFilter === filter.id}>{filter.label}<span>{filter.id === "all" ? CERTIFICATES.length : CERTIFICATES.filter((cert) => cert.category === filter.id).length}</span></button>)}</div></div>
        <div className="credential-grid">{filtered.map((cert, index) => <article className="credential-card" key={cert.id}><div className="credential-card-top"><span className={`credential-icon category-${cert.category}`}><cert.icon size={20}/></span><span className={`credential-category category-${cert.category}`}>{CATEGORY_LABELS[cert.category]}</span></div><div className="credential-card-body"><span className="credential-number">CREDENTIAL / {String(index + 1).padStart(2,"0")}</span><h3>{cert.title}</h3><p className="credential-issuer">{cert.issuer}</p><span className="credential-highlight">{cert.highlight}</span></div><div className="credential-card-foot"><div><span>{cert.date}</span>{cert.credentialId && <code>{cert.credentialId}</code>}</div>{cert.verifyUrl ? <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="verify-link">Verify <ExternalLink size={14}/></a> : <span className="credential-recorded"><BadgeCheck size={14}/> Recorded</span>}</div></article>)}</div>
        {filtered.length === 0 && <p className="credentials-empty">No credentials in this category yet.</p>}
      </section>
    </div>
  );
}
