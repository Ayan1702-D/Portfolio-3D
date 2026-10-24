"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, BadgeCheck, Briefcase, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { SKILL_BARS, PERSONAL_INFO } from "@/lib/constants";

const journey = [
  { period: "2024", icon: Briefcase, title: "Machine Learning Intern", place: "Aurionpro Solutions", detail: "Worked with an engineering team on model development, data analysis, and AI solution integration.", tag: "Professional experience" },
  { period: "2022 — 2027", icon: GraduationCap, title: "B.E. Computer Science (AI/ML)", place: "LTCE Mumbai", detail: "Building a foundation in deep learning, computer vision, NLP, databases, and software engineering.", tag: "Education" },
  { period: "Earlier", icon: GraduationCap, title: "HSC & SSC", place: "Higher & Secondary School Certificate", detail: "The start of a growing interest in technology and problem solving.", tag: "Education" },
];

const proofPoints = [
  { icon: Briefcase, title: "Industry experience", value: "Aurionpro Solutions", description: "Contributed to enterprise AI and machine learning work." },
  { icon: BadgeCheck, title: "Focused studies", value: "AI & Computer Science", description: "Coursework across deep learning, vision, and language systems." },
  { icon: Award, title: "Built to ship", value: "End-to-end projects", description: "From experiments and APIs to deployment and usable interfaces." },
];

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-hero-inner">
          <div className="about-intro">
            <p className="eyebrow"><span className="status-dot" /> A LITTLE ABOUT ME</p>
            <h1>Curious by nature.<br /><span>Engineer by practice.</span></h1>
            <p>I&apos;m {PERSONAL_INFO.fullName}, an AI/ML engineering student interested in building systems that learn, adapt, and solve real problems. My work brings machine learning and product engineering into the same conversation.</p>
            <div className="about-hero-actions"><Link className="button button-primary" href="/projects">See what I&apos;ve built <ArrowUpRight size={16} /></Link><Link className="text-link" href="/contact">Get in touch <ArrowRight size={16} /></Link></div>
          </div>
          <div className="about-profile-card">
            <div className="profile-spark"><Sparkles size={22} /></div>
            <div className="profile-monogram">AP</div>
            <p className="profile-name">Ayan Pathak</p>
            <p className="profile-role">AI / ML Engineer</p>
            <div className="profile-location"><MapPin size={14} /> Mumbai, India</div>
            <div className="profile-card-foot"><span>Research</span><i /><span>Engineering</span><i /><span>Product</span></div>
          </div>
        </div>
      </section>

      <section className="about-section site-container">
        <div className="section-heading"><div><p className="eyebrow">HOW I WORK</p><h2>Curiosity, with a<br />practical edge.</h2></div><p className="section-intro">I like moving between the model, the data, and the experience around it. The goal is always to make the technical work useful and understandable.</p></div>
        <div className="skill-layout">
          <div className="skill-panel"><div className="skill-panel-heading"><div><p className="eyebrow">TOOLKIT</p><h3>Core competencies</h3></div><span className="skill-count">{SKILL_BARS.length.toString().padStart(2, "0")} AREAS</span></div>
            <div className="skill-list">{SKILL_BARS.map((skill, index) => <div className="skill-row" key={skill.name}><div className="skill-label"><span className="skill-index">0{index + 1}</span><span title={skill.note}>{skill.name}</span><span className="skill-level">{skill.level}%</span></div><div className="skill-track"><motion.span initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }} transition={{ duration: .9, delay: index * .06 }} /></div></div>)}</div>
          </div>
          <div className="toolkit-panel"><div className="toolkit-orbit orbit-large"/><div className="toolkit-orbit orbit-small"/><div className="toolkit-center"><Sparkles size={24}/></div><span className="toolkit-chip tchip-1">Python</span><span className="toolkit-chip tchip-2">PyTorch</span><span className="toolkit-chip tchip-3">Computer vision</span><span className="toolkit-chip tchip-4">Docker</span><span className="toolkit-chip tchip-5">NLP</span><p className="toolkit-caption">The tools are only the beginning.</p></div>
        </div>
      </section>

      <section className="about-proof-section">
        <div className="site-container"><div className="section-heading"><div><p className="eyebrow">PROOF POINTS</p><h2>Learning by doing.</h2></div><p className="section-intro">A mix of hands-on work, focused study, and projects carried through to delivery.</p></div>
          <div className="proof-grid">{proofPoints.map(({ icon: Icon, title, value, description }, index) => <article className="proof-card" key={title}><div className="proof-icon"><Icon size={19}/></div><span className="proof-number">0{index + 1}</span><p className="proof-label">{title}</p><h3>{value}</h3><p className="proof-description">{description}</p></article>)}</div>
        </div>
      </section>

      <section className="about-section site-container"><div className="section-heading"><div><p className="eyebrow">THE JOURNEY</p><h2>Experience that<br />keeps me learning.</h2></div><p className="section-intro">Each step has helped me build a broader view of how thoughtful software gets made.</p></div>
        <div className="journey-list">{journey.map(({ period, icon: Icon, title, place, detail, tag }, index) => <article className="journey-item" key={title}><div className="journey-marker"><span>{String(index + 1).padStart(2, "0")}</span><i/></div><div className="journey-card"><div className="journey-meta"><span className="journey-tag"><Icon size={13}/>{tag}</span><span>{period}</span></div><h3>{title}</h3><p className="journey-place">{place}</p><p className="journey-description">{detail}</p></div></article>)}</div>
      </section>

      <section className="about-cta site-container"><div><p className="eyebrow">NEXT UP</p><h2>Let&apos;s build something<br /><span>useful together.</span></h2></div><Link href="/contact" className="button button-primary">Start a conversation <ArrowUpRight size={17}/></Link></section>
    </div>
  );
}
