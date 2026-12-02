"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import ProjectsLoading from "./loading";
import { ArrowUpRight, ExternalLink, Layers3, Sparkles, X } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { PROJECTS, type Project, type ProjectCategory } from "@/data/projects";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const CATEGORIES: ProjectCategory[] = ["All", ...new Set(PROJECTS.map((project) => project.category))];

function ProjectCard({ project, autoOpen }: { project: Project; autoOpen: boolean }) {
  const [open, setOpen] = useState(autoOpen);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <article className="work-card">
        <DialogTrigger asChild><button type="button" className="work-card-trigger" aria-label={`View details for ${project.title}`}>
          <div className="work-card-image"><Image src={project.image} alt="" fill sizes="(max-width: 760px) 100vw, 50vw" /><span className="work-card-index">WORK / {project.id.padStart(2, "0")}</span><span className="work-card-status"><i className={`status-${project.status ?? "wip"}`} />{project.status ?? "In progress"}</span><span className="work-card-image-arrow"><ArrowUpRight size={18}/></span></div>
          <div className="work-card-content"><div className="work-card-heading"><span>{project.category}</span><Layers3 size={16}/></div><h2>{project.title}</h2><p>{project.description}</p><div className="work-card-tags">{project.techStack.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}{project.techStack.length > 4 && <span>+{project.techStack.length - 4}</span>}</div><div className="work-card-footer"><span>Explore project</span><ArrowUpRight size={15}/></div></div>
        </button></DialogTrigger>
      </article>
      <DialogContent
        className="project-dialog-content block overflow-hidden p-0 sm:max-w-3xl"
        overlayClassName="z-[70] bg-black/30"
        showCloseButton={false}
      >
        <DialogClose asChild>
          <button type="button" className="project-dialog-close" aria-label="Close project">
            <X size={20} aria-hidden="true" />
          </button>
        </DialogClose>
        <div className="max-h-[88dvh] overflow-y-auto overscroll-contain">
        {project.youtubeId ? <div className="project-dialog-media"><iframe src={`https://www.youtube.com/embed/${project.youtubeId}`} title={`${project.title} demo`} allowFullScreen /></div> : <div className="project-dialog-media"><Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 70vw" /><div className="project-dialog-image-label"><Sparkles size={15}/> PROJECT OVERVIEW</div></div>}
        <div className="project-dialog-body"><DialogHeader><p className="eyebrow">{project.category} · {project.status ?? "Project"}</p><DialogTitle className="text-3xl font-bold tracking-tight">{project.title}</DialogTitle><DialogDescription className="text-base leading-relaxed">{project.description}</DialogDescription></DialogHeader>
          <p className="project-dialog-details">{project.fullDetails}</p><div className="work-card-tags">{project.techStack.map((tech) => <span key={tech}>{tech}</span>)}</div>
          <div className="project-dialog-actions"><a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="button button-quiet"><SiGithub size={16}/> Source code <ArrowUpRight size={15}/></a>{project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="button button-primary"><ExternalLink size={15}/> Live demo <ArrowUpRight size={15}/></a>}</div>
        </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ProjectsGrid() {
  const reduceMotion = useReducedMotion();
  const searchParams = useSearchParams();
  const projectId = searchParams.get("id");
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const filtered = PROJECTS.filter((project) => activeCategory === "All" || project.category === activeCategory);

  return <div className="projects-page">
    <section className="projects-hero site-container"><div><p className="eyebrow">A SELECTION OF MY WORK</p><h1>Ideas into<br/><span>working things.</span></h1><p>Explorations in applied AI, machine learning, and software — built to answer real questions and work in the real world.</p></div><div className="projects-total"><span>PROJECTS</span><strong>{PROJECTS.length.toString().padStart(2, "0")}</strong><small>Across {new Set(PROJECTS.map((project) => project.category)).size} disciplines</small></div></section>
    <section className="projects-content site-container"><div className="projects-toolbar"><div><p className="eyebrow">THE WORK</p><h2>Selected projects</h2></div><div className="projects-filters" aria-label="Filter projects">{CATEGORIES.map((category) => <button key={category} onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category} className={activeCategory === category ? "project-filter active" : "project-filter"}>{category}</button>)}</div></div>
      <motion.div layout={!reduceMotion} className="work-grid"><AnimatePresence mode="popLayout">{filtered.map((project) => <motion.div key={project.id} layout={!reduceMotion} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .16 }}><ProjectCard project={project} autoOpen={projectId === project.id}/></motion.div>)}</AnimatePresence></motion.div>
      {filtered.length === 0 && (
        <div className="portfolio-empty">
          <p role="status">{activeCategory === "All" ? "No projects are available yet." : `No projects are filed under ${activeCategory} yet.`}</p>
          {activeCategory !== "All" && <button type="button" className="button button-quiet" onClick={() => {
            setActiveCategory("All");
            document.querySelector<HTMLButtonElement>(".projects-filters button")?.focus();
          }}>Show all projects</button>}
        </div>
      )}
    </section>
    <section className="projects-outro site-container"><div><p className="eyebrow">HAVE A CHALLENGE IN MIND?</p><h2>Let&apos;s figure it out.</h2></div><a href="/contact" className="button button-primary">Talk about a project <ArrowUpRight size={16}/></a></section>
  </div>;
}

export default function Projects() {
  return <Suspense fallback={<ProjectsLoading />}><ProjectsGrid/></Suspense>;
}
