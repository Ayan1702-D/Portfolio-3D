import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit, Code2, Database, Sparkles } from "lucide-react";
import { HERO_STATS, PERSONAL_INFO } from "@/lib/constants";
import { PROJECTS } from "@/data/projects";
import TechMarquee from "@/components/ui/TechMarquee";

const focusAreas = [
  { icon: BrainCircuit, number: "01", title: "Machine learning", text: "From thoughtful experiments to models that solve practical problems." },
  { icon: Code2, number: "02", title: "Product engineering", text: "Reliable, clear software that makes complex ideas easy to use." },
  { icon: Database, number: "03", title: "Data systems", text: "Well considered pipelines, evaluation, and useful signals." },
];

export default function Home() {
  const featured = PROJECTS.slice(0, 3);
  return (
    <div className="site-shell">
      <section className="hero-wrap">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orb" aria-hidden="true" />
        <div className="site-container hero-content">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> {PERSONAL_INFO.availability}</p>
            <p className="hero-kicker">AI / ML ENGINEER · MUMBAI, INDIA</p>
            <h1><span className="hero-name">{PERSONAL_INFO.fullName}</span><br /><span>{PERSONAL_INFO.role}</span></h1>
            <p className="hero-description">Building useful intelligence through machine learning and software — turning complex ideas into products people can use.</p>
            <div className="hero-actions">
              <Link href="/projects" className="button button-primary">Explore my work <ArrowUpRight size={17} /></Link>
              <Link href="/contact" className="button button-quiet">Let&apos;s talk <ArrowRight size={16} /></Link>
            </div>
            <div className="hero-stats">
              {HERO_STATS.map((stat) => <div className="stat-item" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract neural network illustration">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-core"><Sparkles size={33} strokeWidth={1.5} /></div>
            <span className="art-chip chip-one">ML systems</span><span className="art-chip chip-two">Human first</span><span className="art-chip chip-three">Build · Learn · Ship</span>
            <span className="art-caption">Ideas into impact <ArrowDownRight size={15} /></span>
          </div>
        </div>
        <div className="hero-bottom site-container"><span>SCROLL TO EXPLORE</span><span className="hero-line" /></div>
      </section>

      <TechMarquee />

      <section className="section-padding site-container">
        <div className="section-heading"><div><p className="eyebrow">WHAT I DO</p><h2>Good work starts<br />with a clear idea.</h2></div><p className="section-intro">I bring research, engineering, and product thinking together to make technology feel simple and useful.</p></div>
        <div className="focus-grid">{focusAreas.map(({ icon: Icon, number, title, text }) => <article className="focus-card" key={title}><div className="focus-top"><span>{number}</span><Icon size={21} /></div><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="work-section section-padding">
        <div className="site-container">
          <div className="section-heading"><div><p className="eyebrow">SELECTED PROJECTS</p><h2>Made with intention.</h2></div><Link className="text-link" href="/projects">All projects <ArrowUpRight size={17} /></Link></div>
          <div className="project-showcase">{featured.map((project, index) => <Link href={`/projects?id=${project.id}`} className={`showcase-card showcase-${index + 1}`} key={project.id}>
            <div className="showcase-image" style={{ position: "relative", height: index === 0 ? 475 : 230 }}><Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 50vw" /><span className="showcase-number">0{index + 1}</span><span className="showcase-arrow"><ArrowUpRight size={19} /></span></div>
            <div className="showcase-info"><div><p className="eyebrow">{project.category}</p><h3>{project.title}</h3></div><p>{project.description}</p></div>
          </Link>)}</div>
        </div>
      </section>

      <section className="closing-section site-container"><div><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Let&apos;s make it<br /><span>meaningful.</span></h2></div><Link className="button button-primary" href="/contact">Start a conversation <ArrowUpRight size={17} /></Link></section>
    </div>
  );
}
