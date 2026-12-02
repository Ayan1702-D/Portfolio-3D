import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BrainCircuit, Code2, Database } from "lucide-react";
import { HERO_STATS, PERSONAL_INFO } from "@/lib/constants";
import { PROJECTS } from "@/data/projects";
import TechMarquee from "@/components/ui/TechMarquee";
import FeatureBoard from "@/components/home/FeatureBoard";

const focusAreas = [
  { icon: BrainCircuit, number: "01", title: "Machine learning", text: "Experiments that turn into models for a real job, not a demo reel." },
  { icon: Code2, number: "02", title: "Product engineering", text: "Interfaces and services that make a complex system easy to use." },
  { icon: Database, number: "03", title: "Data systems", text: "Pipelines, evaluation, and signals you can actually read." },
];

const statusLabel = (status?: string) => (status === "wip" ? "Draft" : status === "archived" ? "Filed" : "Open");

export default function Home() {
  const featured = PROJECTS.slice(0, 3);
  const counts = PROJECTS.reduce<Record<string, number>>((acc, project) => {
    acc[project.category] = (acc[project.category] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="site-shell">
      <section className="dash-hero-wrap">
        <div className="site-container dash-hero">
          <div className="dash-copy">
            <h1>{PERSONAL_INFO.fullName}</h1>
            <p className="dash-role">{PERSONAL_INFO.role}</p>
            <p className="dash-lead">I turn machine-learning ideas into dependable software—then document the decisions that made the work useful.</p>
            <div className="hero-actions">
              <Link href="/projects" className="button button-primary">Explore my work <ArrowUpRight size={16} /></Link>
              <Link href="/contact" className="button button-quiet">Let&apos;s talk <ArrowRight size={16} /></Link>
            </div>
            <p className="dash-kicker"><span className="status-mark" /> {PERSONAL_INFO.availability}</p>
            <dl className="ledger-stats">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.label}</dt>
                  <dd className="tabular">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <FeatureBoard
            rows={PROJECTS.map((project, index) => ({
              id: project.id,
              index: String(index + 1).padStart(2, "0"),
              title: project.title,
              category: project.category,
              status: statusLabel(project.status),
            }))}
            focus={focusAreas.map(({ number, title, text }) => ({ number, title, text }))}
            signals={Object.entries(counts).map(([label, count]) => ({
              label,
              count: String(count).padStart(2, "0"),
            }))}
            total={String(PROJECTS.length).padStart(2, "0")}
          />
        </div>
      </section>

      <TechMarquee />

      <section className="section-padding site-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">What I do</p>
            <h2>Three kinds of work.</h2>
          </div>
          <p className="section-intro">Research, engineering, and product thinking—three connected parts of the same practice.</p>
        </div>
        <div className="focus-ledger">
          {focusAreas.map(({ icon: Icon, number, title, text }) => (
            <article key={title}>
              <span className="tabular">{number}</span>
              <Icon size={18} strokeWidth={1.75} />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="work-section section-padding">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected projects</p>
              <h2>Recent entries.</h2>
            </div>
            <Link className="text-link" href="/projects">All projects <ArrowUpRight size={16} /></Link>
          </div>
          <div className="project-showcase">
            {featured.map((project, index) => (
              <Link href={`/projects?id=${project.id}`} className={`showcase-card showcase-${index + 1}`} key={project.id}>
                <div className="showcase-image">
                  <Image src={project.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" />
                </div>
                <div className="showcase-info">
                  <div className="showcase-meta">
                    <span className="tabular">0{index + 1}</span>
                    <p className="eyebrow">{project.category}</p>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-section site-container">
        <div>
          <p className="eyebrow">Have something in mind?</p>
          <h2>Let&apos;s make it<br /><span>meaningful.</span></h2>
        </div>
        <Link className="button button-primary" href="/contact">Start a conversation <ArrowUpRight size={16} /></Link>
      </section>
    </div>
  );
}
