// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { motion, AnimatePresence, Variants } from "framer-motion";
// import useSWR from "swr";
// import { ExternalLink, Star, PlayCircle, ArrowUpRight } from "lucide-react";
// import { SiGithub } from "react-icons/si";
// import { track } from "@vercel/analytics";
// import { PROJECTS, ProjectCategory, Project } from "@/data/projects";
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";

// const fetcher = (url: string) => fetch(url).then((res) => res.json());
// const CATEGORIES: ProjectCategory[] = ["All", "NLP", "Computer Vision", "Agentic AI", "Web","Machine Learning","Deep Learning"];
// const BENTO_CARD = "bg-card border border-border rounded-2xl shadow-subtle hover:shadow-card transition-all duration-500";

// const fadeUpVariants: Variants = {
//   hidden: { opacity: 0, y: 24 },
//   visible: (i: number = 0) => ({
//     opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut", delay: i * 0.05 }
//   })
// };

// function StatusBadge({ status }: { status?: "live" | "wip" | "archived" }) {
//   if (!status) return null;
//   const cfg = {
//     live: { label: "Live", dot: "bg-foreground" },
//     wip: { label: "WIP", dot: "bg-muted-foreground" },
//     archived: { label: "Archived", dot: "bg-border" },
//   }[status];
//   return (
//     <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground border border-border text-[10px] font-bold uppercase tracking-widest">
//       <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} /> {cfg.label}
//     </span>
//   );
// }

// function StarCount({ data, error }: { data: Record<string, unknown> | undefined; error: unknown }) {
//   if (!data && !error) return <div className="flex items-center gap-1.5 text-muted-foreground"><Star size={14} /><span className="w-6 h-3 bg-secondary rounded animate-pulse" /></div>;
//   if (error) return <span className="flex items-center gap-1 text-muted-foreground text-sm"><Star size={14} />—</span>;
//   const stars = (data?.stargazers_count as number) ?? 0;
//   return <div className="flex items-center gap-1.5 text-foreground text-sm font-bold"><Star size={14} className="fill-foreground" /><span>{stars > 0 ? stars.toLocaleString() : "—"}</span></div>;
// }

// function ProjectCard({ project }: { project: Project }) {
//   const repoPath = project.githubUrl.replace("https://github.com/", "");
//   const { data, error } = useSWR(repoPath.includes("/") ? `https://api.github.com/repos/${repoPath}` : null, fetcher, { revalidateOnFocus: false });

//   return (
//     <Dialog>
//       <div className="group relative h-[400px] w-full [perspective:1000px]">
//         <DialogTrigger asChild>
//           <div className="absolute w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] cursor-pointer rounded-2xl hover:scale-[1.02]">
//             {/* FRONT */}
//             <div className={`absolute inset-0 w-full h-full overflow-hidden [backface-visibility:hidden] ${BENTO_CARD}`}>
//               <div className="relative w-full h-[55%] border-b border-border bg-secondary/50">
//                 <Image src={project.image} alt={project.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
//                 <div className="absolute top-3 left-3"><StatusBadge status={project.status} /></div>
//                 <div className="absolute top-3 right-3 bg-card px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest border border-border text-foreground shadow-sm">{project.category}</div>
//               </div>
//               <div className="p-6 bg-card">
//                 <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
//                 <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">{project.description}</p>
//               </div>
//             </div>

//             {/* BACK */}
//             <div className={`absolute inset-0 w-full h-full p-8 flex flex-col justify-between [transform:rotateY(180deg)] [backface-visibility:hidden] ${BENTO_CARD}`}>
//               <div>
//                 <div className="flex items-center gap-3 mb-4">
//                   <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
//                 </div>
//                 <p className="text-muted-foreground text-sm leading-relaxed mb-6">{project.description}</p>
//                 <div className="flex flex-wrap gap-2">
//                   {project.techStack.map((tech) => (
//                     <span key={tech} className="px-2.5 py-1 bg-secondary text-secondary-foreground text-xs font-semibold rounded-md border border-border">{tech}</span>
//                   ))}
//                 </div>
//               </div>
//               <div className="flex items-center justify-between pt-4 border-t border-border">
//                 <StarCount data={data} error={error} />
//                 <div className="text-sm font-bold text-foreground flex items-center gap-1">Click to open <ArrowUpRight size={14} /></div>
//               </div>
//             </div>
//           </div>
//         </DialogTrigger>
//       </div>

//       <DialogContent className="max-w-2xl">
//         <DialogHeader>
//           <DialogTitle className="text-2xl font-black flex items-center gap-3 pr-8 text-foreground tracking-tight">
//             {project.title}
//           </DialogTitle>
//           <DialogDescription className="sr-only">Details for {project.title}</DialogDescription>
//         </DialogHeader>

//         <div className="mt-2 flex flex-col gap-6">
//           {project.youtubeId ? (
//             <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-border shadow-sm">
//               <iframe src={`https://www.youtube.com/embed/${project.youtubeId}`} className="w-full h-full" />
//             </div>
//           ) : (
//             <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-border bg-secondary flex flex-col items-center justify-center">
//               <Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-20 mix-blend-luminosity" />
//               <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
//                 <PlayCircle size={40} className="text-muted-foreground" />
//                 <span className="text-sm font-bold text-muted-foreground">Demo Unavailable</span>
//               </div>
//             </div>
//           )}

//           <p className="text-foreground text-base leading-relaxed">{project.fullDetails}</p>

//           <div className="flex flex-wrap gap-2">
//             {project.techStack.map((tech) => (
//               <span key={tech} className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-bold rounded-md border border-border">{tech}</span>
//             ))}
//           </div>

//           <div className="flex gap-3 pt-6 border-t border-border">
//             <a href={project.githubUrl} target="_blank" className="flex items-center gap-2 px-6 py-3 bg-secondary hover:bg-secondary/80 border border-border rounded-full text-sm font-bold text-foreground transition-colors shadow-sm"><SiGithub size={16} /> Source Code</a>
//             {project.demoUrl ? (
//               <a href={project.demoUrl} target="_blank" className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 rounded-full text-sm font-bold text-primary-foreground transition-colors shadow-sm"><ExternalLink size={16} /> Live Demo</a>
//             ) : (
//               <span className="flex items-center gap-2 px-6 py-3 bg-secondary border border-border rounded-full text-sm font-bold text-muted-foreground opacity-50 cursor-not-allowed shadow-sm"><ExternalLink size={16} /> Demo</span>
//             )}
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

// export default function Projects() {
//   const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
//   const filteredProjects = PROJECTS.filter((p) => activeCategory === "All" ? true : p.category === activeCategory);

//   return (
//     <div className="min-h-screen pt-32 pb-24 px-6 max-w-7xl mx-auto">
//       <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className="mb-16">
//         <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">Portfolio</p>
//         <h1 className="text-5xl sm:text-7xl font-black tracking-tighter text-foreground mb-6">Selected Works<span className="text-primary">.</span></h1>
//         <p className="text-muted-foreground text-lg mb-10 max-w-2xl">Projects spanning computer vision, NLP, agentic AI, and full-stack web development.</p>

//         <div className="flex flex-wrap gap-3">
//           {CATEGORIES.map((category) => (
//             <button key={category} onClick={() => { setActiveCategory(category); track("project_filter", { category }); }}
//               className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all border shadow-sm ${activeCategory === category ? "bg-foreground text-background border-foreground" : "bg-card text-muted-foreground hover:bg-secondary hover:text-foreground border-border"}`}>
//               {category}
//             </button>
//           ))}
//         </div>
//       </motion.div>

//       <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
//         <AnimatePresence mode="popLayout">
//           {filteredProjects.map((project) => (
//             <motion.div key={project.id} layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.25, ease: "easeOut" }}>
//               <ProjectCard project={project} />
//             </motion.div>
//           ))}
//         </AnimatePresence>
//       </motion.div>
//     </div>
//   );
// }
"use client";

import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence, Variants } from "framer-motion";
import useSWR from "swr";
import { ExternalLink, Star, PlayCircle, ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { PROJECTS, ProjectCategory, Project } from "@/data/projects";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";

const fetcher = (url: string) => fetch(url).then((res) => res.json());
const CATEGORIES: ProjectCategory[] = ["All", "NLP", "Computer Vision", "Agentic AI", "Web","Machine Learning","Deep Learning"];
const BENTO_CARD = "bg-card border border-border rounded-2xl shadow-subtle hover:shadow-card transition-shadow duration-300";

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut", delay: i * 0.05 }
  })
};

function StatusBadge({ status }: { status?: "live" | "wip" | "archived" }) {
  if (!status) return null;
  const cfg = {
    live: { label: "Live", dot: "bg-green-500" },
    wip: { label: "WIP", dot: "bg-amber-500" },
    archived: { label: "Archived", dot: "bg-muted-foreground" },
  }[status];
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-card text-foreground border border-border shadow-subtle text-[10px] font-bold uppercase tracking-widest">
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} /> {cfg.label}
    </span>
  );
}

function StarCount({ data, error }: { data: Record<string, unknown> | undefined; error: unknown }) {
  if (!data && !error) return <div className="flex items-center gap-1.5 text-muted-foreground"><Star size={14} /><span className="w-6 h-3 bg-secondary rounded animate-pulse" /></div>;
  if (error) return <span className="flex items-center gap-1 text-muted-foreground text-sm"><Star size={14} />—</span>;
  const stars = (data?.stargazers_count as number) ?? 0;
  return <div className="flex items-center gap-1.5 text-foreground text-sm font-semibold"><Star size={14} className="fill-muted-foreground text-muted-foreground" /><span>{stars > 0 ? stars.toLocaleString() : "—"}</span></div>;
}

function ProjectCard({ project, autoOpen = false }: { project: Project; autoOpen?: boolean }) {
  const repoPath = project.githubUrl.replace("https://github.com/", "");
  const { data, error } = useSWR(repoPath.includes("/") ? `https://api.github.com/repos/${repoPath}` : null, fetcher, { revalidateOnFocus: false });
  const [isOpen, setIsOpen] = useState(autoOpen);

  useEffect(() => {
    if (autoOpen) setIsOpen(true);
  }, [autoOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <div className="group relative h-[420px] w-full [perspective:1000px]">
        <DialogTrigger asChild>
          <div className="absolute w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] cursor-pointer rounded-2xl">
            {/* FRONT */}
            <div className={`absolute inset-0 w-full h-full overflow-hidden [backface-visibility:hidden] ${BENTO_CARD}`}>
              <div className="relative w-full h-[55%] border-b border-border bg-secondary/50">
                <Image src={project.image} alt={project.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="absolute top-3 left-3"><StatusBadge status={project.status} /></div>
                <div className="absolute top-3 right-3 bg-card px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-widest border border-border text-foreground shadow-sm">{project.category}</div>
              </div>
              <div className="p-6 bg-card rounded-b-2xl flex flex-col h-[45%]">
                <h3 className="text-lg font-bold text-foreground mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed mb-auto">{project.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="px-2 py-0.5 bg-secondary text-foreground text-xs font-medium rounded-md border border-border">{tech}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* BACK */}
            <div className={`absolute inset-0 w-full h-full p-6 flex flex-col justify-between [transform:rotateY(180deg)] [backface-visibility:hidden] ${BENTO_CARD}`}>
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 bg-signal-soft text-primary text-xs font-medium rounded-md border border-primary/10">{tech}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                <StarCount data={data} error={error} />
                <div className="text-sm font-semibold text-primary flex items-center gap-1">Open <ArrowUpRight size={14} /></div>
              </div>
            </div>
          </div>
        </DialogTrigger>
      </div>

      {/* CHANGED: Removed p-6 padding and overflow-y-auto here. Added flex flex-col and overflow-hidden. */}
      <DialogContent className="sm:max-w-3xl lg:max-w-4xl max-h-[85vh] p-0 flex flex-col overflow-hidden bg-popover text-popover-foreground border-border shadow-card">
        
        {/* CHANGED: This inner div now handles the scrolling and padding */}
        <div className="overflow-y-auto p-6 sm:p-8">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-3 pr-10 tracking-tight">
              {project.title}
            </DialogTitle>
            <DialogDescription className="sr-only">Details for {project.title}</DialogDescription>
          </DialogHeader>

          <div className="mt-4 flex flex-col gap-6">
            {project.youtubeId ? (
              <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-border shadow-sm">
                <iframe src={`https://www.youtube.com/embed/${project.youtubeId}`} className="w-full h-full" />
              </div>
            ) : (
              <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-border bg-secondary flex flex-col items-center justify-center">
                <Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-10" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <PlayCircle size={40} className="text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">Demo Unavailable</span>
                </div>
              </div>
            )}

            <p className="text-base leading-relaxed">{project.fullDetails}</p>

            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="px-3 py-1 bg-secondary text-foreground text-xs font-medium rounded-md border border-border">{tech}</span>
              ))}
            </div>

            <div className="flex gap-3 pt-6 border-t border-border">
              <a href={project.githubUrl} target="_blank" className="flex items-center gap-2 px-6 py-2.5 bg-card hover:bg-secondary border border-border rounded-full text-sm font-semibold transition-colors shadow-subtle"><SiGithub size={16} /> Source Code</a>
              {project.demoUrl ? (
                <a href={project.demoUrl} target="_blank" className="flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary/90 rounded-full text-sm font-semibold text-primary-foreground transition-colors shadow-subtle"><ExternalLink size={16} /> Live Demo</a>
              ) : (
                <span className="flex items-center gap-2 px-6 py-2.5 bg-secondary border border-border rounded-full text-sm font-semibold text-muted-foreground opacity-50 cursor-not-allowed"><ExternalLink size={16} /> Demo</span>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ProjectsGrid() {
  const searchParams = useSearchParams();
  const autoOpenId = searchParams?.get("id");
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  
  const filteredProjects = PROJECTS.filter((p) => activeCategory === "All" ? true : p.category === activeCategory);

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className="mb-16">
        <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">Portfolio</p>
        <h1 className="text-5xl sm:text-7xl font-black tracking-tighter text-foreground mb-6">Selected Works<span className="text-primary">.</span></h1>
        <p className="text-muted-foreground text-lg mb-10 max-w-2xl">Projects spanning computer vision, NLP, agentic AI, and full-stack web development.</p>

        <div className="flex flex-wrap gap-3">
          {CATEGORIES.map((category) => (
            <button key={category} onClick={() => { setActiveCategory(category);}}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all border shadow-sm ${activeCategory === category ? "bg-foreground text-background border-foreground" : "bg-card text-muted-foreground hover:bg-secondary hover:text-foreground border-border"}`}>
              {category}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div key={project.id} layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.25, ease: "easeOut" }}>
              <ProjectCard project={project} autoOpen={autoOpenId === project.id} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  return (
    <Suspense fallback={
      <div className="min-h-screen pt-32 pb-24 px-6 max-w-7xl mx-auto flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
      </div>
    }>
      <ProjectsGrid />
    </Suspense>
  );
}