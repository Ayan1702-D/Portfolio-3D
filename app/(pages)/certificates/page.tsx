// "use client";

// import { useState } from "react";
// import { motion, Variants, AnimatePresence } from "framer-motion";
// import { Award, BadgeCheck, ExternalLink, Trophy, Zap, ChevronDown } from "lucide-react";

// interface Certificate { id: string; title: string; issuer: string; date: string; credentialId?: string; verifyUrl?: string; category: "data" | "ai" | "competition"; icon: typeof Award; highlight?: string; }

// const CERTIFICATES: Certificate[] = [
//   { id: "1", title: "Decoding Data: Insights & Impact through Analytics 2025-26", issuer: "IBM SkillsBuild", date: "July 5, 2025", credentialId: "PLAN-8A8FBB92E28B", category: "data", icon: BadgeCheck, highlight: "Analytics" },
//   { id: "2", title: "Data Analysis with Python (DA0101EN)", issuer: "IBM SkillsBuild", date: "July 4, 2025", credentialId: "DA0101EN", verifyUrl: "https://courses.skillsbuild.skillsnetwork.site/certificates/33f062c142804deea20c4d09b57fd35e", category: "data", icon: BadgeCheck, highlight: "Python & Data" },
//   { id: "3", title: "Big Data 101 (BD0101EN)", issuer: "IBM SkillsBuild", date: "July 5, 2025", credentialId: "BD0101EN", verifyUrl: "https://courses.skillsbuild.skillsnetwork.site/certificates/74001814158c4098b9075ae2da7e2925", category: "data", icon: BadgeCheck, highlight: "Big Data" },
//   { id: "4", title: "Foundation Course on Green Skills and Artificial Intelligence", issuer: "Edunet Foundation × AICTE × Shell India", date: "March 2025", credentialId: "S4F25_147870", category: "ai", icon: Zap, highlight: "AI & Green Tech" },
//   { id: "5", title: "CODE-A-THON 2026 — Finalist", issuer: "Vidyalankar Institute of Technology, Mumbai", date: "January 31, 2026", category: "competition", icon: Trophy, highlight: "ALGORHYTHM '26 Hackathon" },
// ];

// const BENTO_CARD = "bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-subtle hover:shadow-card hover:scale-[1.01] transition-all duration-300";

// const fadeUpVariants: Variants = { hidden: { opacity: 0, y: 24 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut", delay: i * 0.05 } }) };

// function AccordionRow({ cert, isLast }: { cert: Certificate; isLast: boolean }) {
//   const [open, setOpen] = useState(false);
//   return (
//     <div className={`${!isLast ? "border-b border-border" : ""}`}>
//       <button onClick={() => setOpen((v) => !v)} className="w-full flex items-start justify-between gap-3 px-6 py-5 text-left" aria-expanded={open}>
//         <div className="flex-1 min-w-0">
//           <p className="text-foreground text-base font-bold leading-snug line-clamp-2 mb-1">{cert.title}</p>
//           <p className="text-muted-foreground text-sm">{cert.issuer.split("×")[0].trim()}</p>
//         </div>
//         <ChevronDown size={18} className={`shrink-0 mt-0.5 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
//       </button>
//       <AnimatePresence initial={false}>
//         {open && (
//           <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22, ease: "easeInOut" }} className="overflow-hidden">
//             <div className="px-6 pb-5 flex flex-col gap-3">
//               <span className="text-muted-foreground text-sm font-semibold">{cert.date}</span>
//               {cert.credentialId && <p className="text-muted-foreground text-sm font-mono bg-secondary px-3 py-1.5 rounded-md self-start border border-border">ID: {cert.credentialId}</p>}
//               {cert.verifyUrl && <a href={cert.verifyUrl} target="_blank" className="self-start inline-flex items-center gap-1.5 px-4 py-2 mt-2 rounded-lg bg-foreground text-background text-sm font-bold transition-transform hover:scale-105 shadow-sm">Validate Authenticity <ExternalLink size={14} /></a>}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// export default function Certificates() {
//   return (
//     <div className="min-h-screen bg-background text-foreground pt-32 pb-24 px-6 max-w-7xl mx-auto">
//       <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className="mb-16">
//         <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">Credentials</p>
//         <h1 className="text-5xl sm:text-7xl font-black tracking-tighter text-foreground mb-6 leading-tight">
//           Certifications & Awards<span className="text-primary">.</span>
//         </h1>
//         <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
//           Verified professional credentials, technical courses, and competitive achievements spanning data science, artificial intelligence, and software engineering.
//         </p>
//       </motion.section>

//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
//         {[{ value: "3", label: "IBM Credentials" }, { value: "1", label: "AI Certification" }, { value: "1", label: "Hackathon Finalist" }].map((stat, i) => (
//           <motion.div custom={i} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} key={stat.label} className={BENTO_CARD + " flex flex-col items-center justify-center text-center !p-8"}>
//             <span className="text-5xl font-black tracking-tighter text-foreground mb-2">{stat.value}</span>
//             <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</span>
//           </motion.div>
//         ))}
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {CERTIFICATES.map((cert, i) => (
//           <motion.div key={cert.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={fadeUpVariants} className={BENTO_CARD}>
//             <div className="flex items-start justify-between gap-3 mb-6">
//               <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary border border-border text-foreground"><cert.icon size={20} /></div>
//             </div>
//             <h3 className="text-xl font-bold text-foreground mb-2 leading-snug">{cert.title}</h3>
//             <p className="text-sm font-semibold text-muted-foreground mb-4">{cert.issuer}</p>
//             {cert.highlight && <span className="inline-block mb-6 px-3 py-1 bg-secondary border border-border rounded-md text-xs font-bold uppercase tracking-widest text-secondary-foreground">{cert.highlight}</span>}
//             <div className="flex items-end justify-between gap-4 pt-6 border-t border-border mt-auto flex-wrap">
//               <div className="text-sm font-semibold text-muted-foreground space-y-1 min-w-0">
//                 <div>{cert.date}</div>
//                 {cert.credentialId && <div className="font-mono truncate">ID: {cert.credentialId}</div>}
//               </div>
//               {cert.verifyUrl && <a href={cert.verifyUrl} target="_blank" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-secondary hover:bg-secondary/80 border border-border text-foreground text-sm font-bold transition-colors shrink-0 shadow-sm">Verify <ExternalLink size={14} /></a>}
//             </div>
//           </motion.div>
//         ))}
//       </div>

//       <section className="mt-32">
//         <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants}>
//           <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">Quick Reference</p>
//           <h2 className="text-3xl font-bold tracking-tight text-foreground mb-8">Verification Matrix</h2>
//         </motion.div>
        
//         <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className="hidden md:block rounded-2xl border border-border overflow-hidden bg-card shadow-sm">
//           <table className="w-full text-sm">
//             <thead>
//               <tr className="border-b border-border bg-secondary/50">
//                 {["Credential", "Issuer", "Date", "ID / Verify"].map((h) => <th key={h} className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">{h}</th>)}
//               </tr>
//             </thead>
//             <tbody>
//               {CERTIFICATES.map((cert, i) => (
//                 <tr key={cert.id} className={`border-b border-border hover:bg-secondary/30 transition-colors ${i === CERTIFICATES.length - 1 ? "border-b-0" : ""}`}>
//                   <td className="px-6 py-5 text-foreground font-bold max-w-[300px]"><span className="line-clamp-2">{cert.title}</span></td>
//                   <td className="px-6 py-5 text-muted-foreground font-medium">{cert.issuer.split("×")[0].trim()}</td>
//                   <td className="px-6 py-5 text-muted-foreground font-medium">{cert.date}</td>
//                   <td className="px-6 py-5">
//                     {cert.verifyUrl ? <a href={cert.verifyUrl} target="_blank" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-secondary border border-border text-foreground hover:bg-secondary/80 transition-colors text-xs font-bold">Validate <ExternalLink size={12} /></a> : cert.credentialId ? <span className="font-mono text-xs font-medium text-muted-foreground">{cert.credentialId}</span> : <span className="text-muted-foreground">—</span>}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </motion.div>
//         <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className="md:hidden rounded-2xl border border-border overflow-hidden bg-card shadow-sm">
//           {CERTIFICATES.map((cert, i) => <AccordionRow key={cert.id} cert={cert} isLast={i === CERTIFICATES.length - 1} />)}
//         </motion.div>
//       </section>
//     </div>
//   );
// }
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, BadgeCheck, ExternalLink, Trophy, Zap, ChevronDown } from "lucide-react";

interface Certificate { id: string; title: string; issuer: string; date: string; credentialId?: string; verifyUrl?: string; category: "data" | "ai" | "competition"; icon: typeof Award; highlight?: string; }

const CERTIFICATES: Certificate[] = [
  { id: "1", title: "Decoding Data: Insights & Impact through Analytics 2025-26", issuer: "IBM SkillsBuild", date: "July 5, 2025", credentialId: "PLAN-8A8FBB92E28B", category: "data", icon: BadgeCheck, highlight: "Analytics" },
  { id: "2", title: "Data Analysis with Python (DA0101EN)", issuer: "IBM SkillsBuild", date: "July 4, 2025", credentialId: "DA0101EN", verifyUrl: "https://courses.skillsbuild.skillsnetwork.site/certificates/33f062c142804deea20c4d09b57fd35e", category: "data", icon: BadgeCheck, highlight: "Python & Data" },
  { id: "3", title: "Big Data 101 (BD0101EN)", issuer: "IBM SkillsBuild", date: "July 5, 2025", credentialId: "BD0101EN", verifyUrl: "https://courses.skillsbuild.skillsnetwork.site/certificates/74001814158c4098b9075ae2da7e2925", category: "data", icon: BadgeCheck, highlight: "Big Data" },
  { id: "4", title: "Foundation Course on Green Skills and Artificial Intelligence", issuer: "Edunet Foundation × AICTE × Shell India", date: "March 2025", credentialId: "S4F25_147870", category: "ai", icon: Zap, highlight: "AI & Green Tech" },
  { id: "5", title: "CODE-A-THON 2026 — Finalist", issuer: "Vidyalankar Institute of Technology, Mumbai", date: "January 31, 2026", category: "competition", icon: Trophy, highlight: "ALGORHYTHM '26 Hackathon" },
];

const BENTO_CARD = "bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-subtle hover:shadow-card transition-shadow duration-300";

const CATEGORY_META = {
  data: { label: "Data Analytics", badgeClass: "bg-blue-50 text-blue-700 border-blue-200", dotClass: "bg-blue-600" },
  ai: { label: "AI & Emerging Tech", badgeClass: "bg-violet-50 text-violet-700 border-violet-200", dotClass: "bg-violet-600" },
  competition: { label: "Hackathon", badgeClass: "bg-amber-50 text-amber-800 border-amber-200", dotClass: "bg-amber-600" },
};

function AccordionRow({ cert, isLast }: { cert: Certificate; isLast: boolean }) {
  const [open, setOpen] = useState(false);
  const meta = CATEGORY_META[cert.category];
  return (
    <div className={`${!isLast ? "border-b border-border" : ""}`}>
      <button onClick={() => setOpen((v) => !v)} className="w-full flex items-start justify-between gap-3 px-6 py-5 text-left" aria-expanded={open}>
        <div className="flex-1 min-w-0">
          <p className="text-foreground text-sm font-semibold leading-snug line-clamp-2 mb-1">{cert.title}</p>
          <p className="text-muted-foreground text-xs">{cert.issuer.split("×")[0].trim()}</p>
        </div>
        <ChevronDown size={16} className={`shrink-0 mt-0.5 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22, ease: "easeInOut" }} className="overflow-hidden">
            <div className="px-6 pb-5 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                 <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${meta.badgeClass}`}><span className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`} />{meta.label}</span>
                 <span className="text-muted-foreground text-xs">{cert.date}</span>
              </div>
              {cert.credentialId && <p className="text-muted-foreground text-xs font-mono">ID: {cert.credentialId}</p>}
              {cert.verifyUrl && <a href={cert.verifyUrl} target="_blank" className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 mt-1 rounded-md bg-secondary border border-border text-foreground text-xs font-semibold shadow-subtle hover:bg-secondary/80">Validate <ExternalLink size={12} /></a>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Certificates() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <section className="mb-16">
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-foreground mb-6 leading-tight">Certifications & Awards.</h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">Verified professional credentials, technical courses, and competitive achievements spanning data science, artificial intelligence, and software engineering.</p>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
        {[{ value: "3", label: "IBM Credentials" }, { value: "1", label: "AI Certification" }, { value: "1", label: "Hackathon Finalist" }].map((stat) => (
          <div key={stat.label} className={BENTO_CARD + " flex flex-col items-center justify-center text-center !p-6"}>
            <span className="text-4xl font-black tracking-tight text-foreground mb-1">{stat.value}</span>
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CERTIFICATES.map((cert) => {
          const meta = CATEGORY_META[cert.category];
          return (
            <div key={cert.id} className={BENTO_CARD}>
              <div className="flex items-start justify-between gap-3 mb-6">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-card border border-border text-foreground shadow-subtle"><cert.icon size={20} /></div>
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold border ${meta.badgeClass}`}><span className={`w-1.5 h-1.5 rounded-full ${meta.dotClass}`} />{meta.label}</span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 leading-snug">{cert.title}</h3>
              <p className="text-sm font-semibold text-muted-foreground mb-4">{cert.issuer}</p>
              {cert.highlight && <span className="inline-block mb-6 px-2.5 py-1 bg-secondary border border-border rounded-md text-xs font-semibold text-secondary-foreground">{cert.highlight}</span>}
              <div className="flex items-end justify-between gap-4 pt-5 border-t border-border mt-auto flex-wrap">
                <div className="text-xs font-medium text-muted-foreground space-y-1 min-w-0">
                  <div>{cert.date}</div>
                  {cert.credentialId && <div className="font-mono truncate">ID: {cert.credentialId}</div>}
                </div>
                {cert.verifyUrl && <a href={cert.verifyUrl} target="_blank" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-secondary hover:bg-secondary/80 border border-border text-foreground text-xs font-bold transition-colors shrink-0 shadow-subtle">Verify <ExternalLink size={12} /></a>}
              </div>
            </div>
          );
        })}
      </div>

      <section className="mt-24">
        <h2 className="text-2xl font-bold tracking-tight text-foreground mb-6">Verification Matrix</h2>
        <div className="hidden md:block rounded-2xl border border-border overflow-hidden bg-card shadow-subtle">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                {["Credential", "Issuer", "Date", "ID / Verify"].map((h) => <th key={h} className="text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {CERTIFICATES.map((cert, i) => (
                <tr key={cert.id} className={`border-b border-border hover:bg-secondary/30 transition-colors ${i === CERTIFICATES.length - 1 ? "border-b-0" : ""}`}>
                  <td className="px-6 py-5 text-foreground font-semibold max-w-[300px]"><span className="line-clamp-2">{cert.title}</span></td>
                  <td className="px-6 py-5 text-muted-foreground font-medium">{cert.issuer.split("×")[0].trim()}</td>
                  <td className="px-6 py-5 text-muted-foreground font-medium">{cert.date}</td>
                  <td className="px-6 py-5">
                    {cert.verifyUrl ? <a href={cert.verifyUrl} target="_blank" className="inline-flex items-center gap-1 text-primary hover:underline font-semibold">Validate <ExternalLink size={12} /></a> : cert.credentialId ? <span className="font-mono text-xs font-medium text-muted-foreground">{cert.credentialId}</span> : <span className="text-muted-foreground">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="md:hidden rounded-2xl border border-border overflow-hidden bg-card shadow-subtle">
          {CERTIFICATES.map((cert, i) => <AccordionRow key={cert.id} cert={cert} isLast={i === CERTIFICATES.length - 1} />)}
        </div>
      </section>
    </div>
  );
}