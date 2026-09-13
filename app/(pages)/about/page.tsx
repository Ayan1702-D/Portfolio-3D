// "use client";

// import { useEffect, useRef, useMemo, Suspense } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { Html } from "@react-three/drei";
// import { motion, Variants } from "framer-motion";
// import gsap from "gsap";
// import ScrollTrigger from "gsap/ScrollTrigger";
// import { Tilt } from "react-tilt";
// import { Award, BadgeCheck, Briefcase, GraduationCap, MapPin, Trophy } from "lucide-react";
// import * as THREE from "three";
// import { SKILL_BARS } from "@/lib/constants";

// if (typeof window !== "undefined") {
//   gsap.registerPlugin(ScrollTrigger);
// }

// const skills = ["Python", "TensorFlow", "PyTorch", "Keras", "OpenCV", "Django", "Docker", "SQL"];
// const BENTO_CARD = "bg-card border border-border rounded-2xl p-6 md:p-8 shadow-subtle hover:shadow-card hover:scale-[1.01] transition-all duration-300";

// const achievements = [
//   { icon: Trophy, title: "Machine Learning Internship", issuer: "Aurionpro Solutions", detail: "Worked on model development, dataset analysis, and AI solution integration in an enterprise environment." },
//   { icon: BadgeCheck, title: "AI/ML Engineering Track", issuer: "LTCE Mumbai", detail: "Focused academic path across deep learning, computer vision, NLP, databases, and software engineering." },
//   { icon: Award, title: "Production Deployment Practice", issuer: "Docker, Vercel, GitHub", detail: "Built, containerized, and deployed a modern portfolio using Next.js, React Three Fiber, and CI-ready tooling." },
// ];

// const fadeUpVariants: Variants = {
//   hidden: { opacity: 0, y: 24 },
//   visible: (i: number = 0) => ({
//     opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut", delay: i * 0.05 }
//   })
// };

// function SkillSphere() {
//   const groupRef = useRef<THREE.Group>(null);
//   const skillPositions = useMemo(() => {
//     const positions: THREE.Vector3[] = [];
//     const phi = Math.PI * (3 - Math.sqrt(5));
//     for (let i = 0; i < skills.length; i++) {
//       const y = 1 - (i / (skills.length - 1)) * 2;
//       const radiusAtY = Math.sqrt(1 - y * y);
//       const theta = phi * i;
//       const x = Math.cos(theta) * radiusAtY;
//       const z = Math.sin(theta) * radiusAtY;
//       positions.push(new THREE.Vector3(x * 2.5, y * 2.5, z * 2.5));
//     }
//     return positions;
//   }, []);

//   useFrame((_, delta) => {
//     if (groupRef.current) {
//       groupRef.current.rotation.y += delta * 0.25;
//       groupRef.current.rotation.x += delta * 0.08;
//     }
//   });

//   return (
//     <group ref={groupRef}>
//       <mesh>
//         <sphereGeometry args={[2.5, 16, 16]} />
//         <meshBasicMaterial color="#1d4ed8" transparent opacity={0.05} wireframe />
//       </mesh>
//       {skills.map((skill, i) => (
//         <group key={skill} position={skillPositions[i]}>
//           <Html center transform sprite distanceFactor={8}>
//             <div className="px-3 py-1.5 bg-card border border-border text-foreground text-xs font-bold rounded-full whitespace-nowrap shadow-sm cursor-default">
//               {skill}
//             </div>
//           </Html>
//         </group>
//       ))}
//     </group>
//   );
// }

// function DotIndicator({ level }: { level: number }) {
//   const filled = Math.round(level / 20);
//   return (
//     <div className="flex items-center gap-1.5">
//       {Array.from({ length: 5 }).map((_, i) => (
//         <span key={i} className={`w-2 h-2 rounded-full ${i < filled ? "bg-primary" : "bg-border"}`} />
//       ))}
//     </div>
//   );
// }

// const timeline = [
//   { type: "work", icon: Briefcase, dotColor: "border-primary", period: "2024", title: "Machine Learning Intern", company: "Aurionpro Solutions", location: "Navi Mumbai, India", description: "Contributed to ML model development and optimization. Collaborated with senior engineers to analyse datasets, train algorithms, and integrate AI solutions into enterprise architectures.", isCard: true },
//   { type: "edu", icon: GraduationCap, dotColor: "border-border", period: "2022 — 2027", title: "B.E. Computer Science (AI/ML)", company: "LTCE Mumbai", description: "Specializing in deep learning, computer vision, and NLP systems.", isCard: false },
//   { type: "edu", icon: GraduationCap, dotColor: "border-border", period: "Prior Education", title: "HSC & SSC", company: "Higher & Secondary School Certificate", description: "", isCard: false },
// ];

// export default function About() {
//   const timelineRef = useRef<HTMLDivElement>(null);
//   const pathRef = useRef<SVGPathElement>(null);

//   useEffect(() => {
//     if (!pathRef.current || !timelineRef.current) return;
//     const path = pathRef.current;
//     const length = path.getTotalLength();
//     gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
//     const trigger = ScrollTrigger.create({ trigger: timelineRef.current, start: "top 70%", end: "bottom 30%", scrub: 1.5, animation: gsap.to(path, { strokeDashoffset: 0, ease: "none" }) });
//     return () => trigger.kill();
//   }, []);

//   return (
//     <div className="min-h-screen pt-32 pb-24 px-6 max-w-7xl mx-auto flex flex-col gap-32">
//       <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className="max-w-3xl">
//         <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">About Me</p>
//         <h1 className="text-5xl sm:text-7xl font-black tracking-tighter leading-tight mb-8 text-foreground">
//           Engineering Intelligence<span className="text-primary">.</span>
//         </h1>
//         <p className="text-muted-foreground text-lg sm:text-xl leading-relaxed">
//           I am an AI/ML engineering student dedicated to architecting systems that learn, adapt, and solve complex problems. My focus bridges deep learning theory with practical, scalable applications — from neural networks to efficient backend architectures.
//         </p>
//       </motion.section>

//       <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
//         <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className={BENTO_CARD + " h-[420px] relative !p-0 overflow-hidden flex items-center justify-center bg-secondary/40 shadow-inner"}>
//           <Canvas camera={{ position: [0, 0, 7], fov: 50 }} gl={{ antialias: false }} dpr={[1, 1.5]}>
//             <ambientLight intensity={0.8} />
//             <Suspense fallback={null}><SkillSphere /></Suspense>
//           </Canvas>
//         </motion.div>
//         <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className="flex flex-col gap-8">
//           <h2 className="text-3xl font-bold tracking-tight text-foreground">Core Competencies</h2>
//           <div className="flex flex-col gap-6">
//             {SKILL_BARS.map((skill) => (
//               <div key={skill.name}>
//                 <div className="flex items-center justify-between mb-3">
//                   <span className="text-foreground font-semibold text-sm cursor-help underline decoration-dotted decoration-border underline-offset-4" title={skill.note}>{skill.name}</span>
//                   <DotIndicator level={skill.level} />
//                 </div>
//                 <div className="w-full h-1 bg-secondary rounded-full overflow-hidden">
//                   <motion.div custom={`${skill.level}%`} initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }} className="h-full bg-foreground rounded-full" />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </motion.div>
//       </section>

//       <section>
//         <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className="max-w-3xl mb-12">
//           <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">Proof Points</p>
//           <h2 className="text-4xl font-bold tracking-tight text-foreground mb-4">Certifications & Achievements<span className="text-primary">.</span></h2>
//         </motion.div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {achievements.map((item, i) => (
//             <motion.div key={item.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className={BENTO_CARD}>
//               <div className="mb-6 flex size-10 items-center justify-center rounded-lg bg-secondary border border-border text-foreground">
//                 <item.icon size={18} />
//               </div>
//               <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
//               <p className="text-sm font-semibold text-muted-foreground mb-4">{item.issuer}</p>
//               <p className="text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       <section ref={timelineRef} className="relative grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-16">
//         <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className="lg:sticky lg:top-32 h-fit">
//           <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mb-4">Experience</p>
//           <h2 className="text-4xl font-bold tracking-tight text-foreground mb-4">Journey & Milestones<span className="text-primary">.</span></h2>
//         </motion.div>
//         <div className="relative pl-10 sm:pl-16">
//           <svg className="absolute left-2 sm:left-6 top-2 w-[2px] pointer-events-none overflow-visible text-border" style={{ height: "calc(100% - 16px)" }} preserveAspectRatio="none">
//             <path ref={pathRef} d="M 1 0 L 1 2000" fill="none" stroke="currentColor" strokeWidth="2" />
//           </svg>
//           <div className="flex flex-col gap-12">
//             {timeline.map((item, idx) => (
//               <motion.div key={idx} custom={idx} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className="relative">
//                 <div className={`absolute -left-10 sm:-left-[3.5rem] top-1.5 w-3.5 h-3.5 bg-card border-2 ${item.dotColor} rounded-full z-10`} />
//                 {item.isCard ? (
//                   <Tilt options={{ max: 5, scale: 1, speed: 400, glare: false }}>
//                     <div className={BENTO_CARD + " !hover:scale-100"}>
//                       <div className="flex items-center gap-2 mb-4 text-xs font-bold tracking-widest uppercase text-muted-foreground">
//                         <item.icon size={14} /> <span>Professional Experience</span>
//                       </div>
//                       <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
//                       <h4 className="text-foreground font-medium mb-1">{item.company}</h4>
//                       {item.location && (
//                         <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-5">
//                           <MapPin size={12} /> <span>{item.location}</span>
//                         </div>
//                       )}
//                       <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
//                     </div>
//                   </Tilt>
//                 ) : (
//                   <div>
//                     <div className="flex items-center gap-2 mb-3 text-xs font-bold tracking-widest uppercase text-muted-foreground">
//                       <item.icon size={14} /> <span>{item.period}</span>
//                     </div>
//                     <h3 className="text-lg font-bold text-foreground mb-1">{item.title}</h3>
//                     <h4 className="text-muted-foreground font-medium">{item.company}</h4>
//                     {item.description && <p className="text-muted-foreground text-sm mt-2">{item.description}</p>}
//                   </div>
//                 )}
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }
"use client";

import { useEffect, useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { motion } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Tilt } from "react-tilt";
import { Award, BadgeCheck, Briefcase, GraduationCap, MapPin, Trophy } from "lucide-react";
import * as THREE from "three";
import { SKILL_BARS } from "@/lib/constants";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const skills = ["Python", "TensorFlow", "PyTorch", "Keras", "OpenCV", "Django", "Docker", "SQL"];
const BENTO_CARD = "bg-card border border-border rounded-2xl p-6 md:p-8 shadow-subtle hover:shadow-card transition-shadow duration-300";

const achievements = [
  { icon: Trophy, title: "Machine Learning Internship", issuer: "Aurionpro Solutions", detail: "Worked on model development, dataset analysis, and AI solution integration in an enterprise environment." },
  { icon: BadgeCheck, title: "AI/ML Engineering Track", issuer: "LTCE Mumbai", detail: "Focused academic path across deep learning, computer vision, NLP, databases, and software engineering." },
  { icon: Award, title: "Production Deployment Practice", issuer: "Docker, Vercel, GitHub", detail: "Built, containerized, and deployed a modern portfolio using Next.js, React Three Fiber, and CI-ready tooling." },
];

const fadeUpVariants = { hidden: { opacity: 0, y: 24 }, visible: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut", delay: i * 0.05 } }) };

function SkillSphere() {
  const groupRef = useRef<THREE.Group>(null);
  const skillPositions = useMemo(() => {
    const positions: THREE.Vector3[] = [];
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < skills.length; i++) {
      const y = 1 - (i / (skills.length - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;
      positions.push(new THREE.Vector3(Math.cos(theta) * radiusAtY * 2.5, y * 2.5, Math.sin(theta) * radiusAtY * 2.5));
    }
    return positions;
  }, []);

  const targetScale = new THREE.Vector3(1, 1, 1);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
      groupRef.current.rotation.x += delta * 0.08;
      // Bloom Entrance
      if (groupRef.current.scale.x < 0.99) {
        groupRef.current.scale.lerp(targetScale, delta * 2.5);
      }
    }
  });

  return (
    <group ref={groupRef} scale={[0,0,0]}>
      <mesh><sphereGeometry args={[2.5, 16, 16]} /><meshBasicMaterial color="#6D28D9" transparent opacity={0.1} wireframe /></mesh>
      {skills.map((skill, i) => (
        <group key={skill} position={skillPositions[i]}>
          <Html center transform sprite distanceFactor={8}>
            <div className="px-3 py-1.5 bg-background border border-primary text-primary text-xs font-semibold rounded-full whitespace-nowrap shadow-subtle cursor-default">{skill}</div>
          </Html>
        </group>
      ))}
    </group>
  );
}

function DotIndicator({ level }: { level: number }) {
  const filled = Math.round(level / 20);
  return <div className="flex items-center gap-1.5">{Array.from({ length: 5 }).map((_, i) => <span key={i} className={`w-2 h-2 rounded-full ${i < filled ? "bg-primary" : "bg-border"}`} />)}</div>;
}

const timeline = [
  { type: "work", icon: Briefcase, dotColor: "border-primary", period: "2024", title: "Machine Learning Intern", company: "Aurionpro Solutions", location: "Navi Mumbai, India", description: "Contributed to ML model development and optimization. Collaborated with senior engineers to analyse datasets, train algorithms, and integrate AI solutions into enterprise architectures.", isCard: true },
  { type: "edu", icon: GraduationCap, dotColor: "border-border", period: "2022 — 2027", title: "B.E. Computer Science (AI/ML)", company: "LTCE Mumbai", description: "Specializing in deep learning, computer vision, and NLP systems.", isCard: false },
  { type: "edu", icon: GraduationCap, dotColor: "border-border", period: "Prior Education", title: "HSC & SSC", company: "Higher & Secondary School Certificate", description: "", isCard: false },
];

export default function About() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!pathRef.current || !timelineRef.current) return;
    const path = pathRef.current;
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    const trigger = ScrollTrigger.create({ trigger: timelineRef.current, start: "top 70%", end: "bottom 30%", scrub: 1.5, animation: gsap.to(path, { strokeDashoffset: 0, ease: "none" }) });
    return () => trigger.kill();
  }, []);

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 max-w-7xl mx-auto flex flex-col gap-24 sm:gap-32">
      <section className="max-w-3xl">
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight mb-6 text-foreground">Engineering Intelligence.</h1>
        <p className="text-muted-foreground text-lg sm:text-xl leading-relaxed">I am an AI/ML engineering student dedicated to architecting systems that learn, adapt, and solve complex problems. My focus bridges deep learning theory with practical, scalable applications — from neural networks to efficient backend architectures.</p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className={BENTO_CARD + " h-[420px] relative !p-0 overflow-hidden flex items-center justify-center bg-card"}>
          <Canvas camera={{ position: [0, 0, 7], fov: 50 }} gl={{ antialias: false }} dpr={[1, 1.5]}>
            <ambientLight intensity={0.8} />
            <Suspense fallback={null}><SkillSphere /></Suspense>
          </Canvas>
        </div>
        <div className="flex flex-col gap-8">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Core Competencies</h2>
          <div className="flex flex-col gap-6">
            {SKILL_BARS.map((skill) => (
              <div key={skill.name}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-foreground font-semibold text-sm cursor-help underline decoration-dotted decoration-border underline-offset-4" title={skill.note}>{skill.name}</span>
                  <DotIndicator level={skill.level} />
                </div>
                <div className="w-full h-1 bg-secondary rounded-full overflow-hidden">
                  <motion.div custom={`${skill.level}%`} initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }} className="h-full bg-primary rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-3xl mb-10"><h2 className="text-2xl font-bold tracking-tight text-foreground mb-4">Certifications & Achievements</h2></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item) => (
            <div key={item.title} className={BENTO_CARD}>
              <div className="mb-6 flex size-10 items-center justify-center rounded-lg bg-signal-soft border border-primary/10 text-primary"><item.icon size={18} /></div>
              <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm font-semibold text-muted-foreground mb-3">{item.issuer}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section ref={timelineRef} className="relative grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-16">
        <div className="lg:sticky lg:top-32 h-fit"><h2 className="text-2xl font-bold tracking-tight text-foreground mb-4">Journey & Milestones</h2></div>
        <div className="relative pl-10 sm:pl-16">
          <svg className="absolute left-2 sm:left-6 top-2 w-[2px] pointer-events-none overflow-visible text-border" style={{ height: "calc(100% - 16px)" }} preserveAspectRatio="none"><path ref={pathRef} d="M 1 0 L 1 2000" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
          <div className="flex flex-col gap-12">
            {timeline.map((item, idx) => (
              <div key={idx} className="relative">
                <div className={`absolute -left-10 sm:-left-[3.5rem] top-1.5 w-3.5 h-3.5 bg-background border-2 ${item.dotColor} rounded-full z-10`} />
                {item.isCard ? (
                  <Tilt options={{ max: 5, scale: 1, speed: 400, glare: false }}>
                    <div className={BENTO_CARD}>
                      <div className="flex items-center gap-2 mb-4 text-xs font-semibold uppercase tracking-widest text-primary"><item.icon size={14} /> <span>Professional Experience</span></div>
                      <h3 className="text-xl font-bold text-foreground mb-1">{item.title}</h3>
                      <h4 className="text-foreground font-medium mb-1">{item.company}</h4>
                      {item.location && <div className="flex items-center gap-1.5 text-muted-foreground text-sm mb-4"><MapPin size={12} /> <span>{item.location}</span></div>}
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </Tilt>
                ) : (
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground"><item.icon size={14} /> <span>{item.period}</span></div>
                    <h3 className="text-lg font-bold text-foreground mb-1">{item.title}</h3>
                    <h4 className="text-muted-foreground font-medium">{item.company}</h4>
                    {item.description && <p className="text-muted-foreground text-sm mt-1">{item.description}</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}