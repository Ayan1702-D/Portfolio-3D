"use client";

import { useEffect, useRef, useState, useMemo, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, Briefcase, Code2, Rocket } from "lucide-react";
import { motion, useInView, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { HERO_STATS } from "@/lib/constants";
import { PERSONAL_INFO } from "@/lib/constants";
import { PROJECTS } from "@/data/projects";
import TechMarquee from "@/components/ui/TechMarquee";

const ROLES = ["ML Engineer", "AI Developer", "Data Scientist"];
const featuredProjects = PROJECTS.slice(0, 3);

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function MagneticPrimaryCTA({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => { setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reducedMotion || !ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    x.set((clientX - (left + width / 2)) * 0.2);
    y.set((clientY - (top + height / 2)) * 0.2);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} style={{ x: springX, y: springY }} className="inline-block">
      {children}
    </motion.div>
  );
}

function NeuralNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef  = useRef<THREE.LineSegments>(null);

  const { positions, linePositions } = useMemo(() => {
    const particleCount = 350;
    const maxDistance   = 1.5;
    const positionsArray = new Float32Array(particleCount * 3);
    const vectors: THREE.Vector3[] = [];
    for (let i = 0; i < particleCount; i++) {
      const x = (seededRandom(i * 3 + 1) - 0.5) * 20;
      const y = (seededRandom(i * 3 + 2) - 0.5) * 20;
      const z = (seededRandom(i * 3 + 3) - 0.5) * 20;
      positionsArray[i * 3] = x; positionsArray[i * 3 + 1] = y; positionsArray[i * 3 + 2] = z;
      vectors.push(new THREE.Vector3(x, y, z));
    }
    const linesArray: number[] = [];
    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        if (vectors[i].distanceTo(vectors[j]) < maxDistance) {
          linesArray.push(vectors[i].x, vectors[i].y, vectors[i].z, vectors[j].x, vectors[j].y, vectors[j].z);
        }
      }
    }
    return { positions: positionsArray, linePositions: new Float32Array(linesArray) };
  }, []);

  const rotationRef = useRef({ x: 0, y: 0 });
  const targetScale = new THREE.Vector3(1, 1, 1);

  useFrame((state, delta) => {
    const { pointer } = state;
    rotationRef.current.y += delta * 0.05;
    rotationRef.current.x += delta * 0.02;
    if (pointsRef.current) { pointsRef.current.rotation.x = rotationRef.current.x + (pointer.y * Math.PI) / 12 * 0.15; pointsRef.current.rotation.y = rotationRef.current.y + (pointer.x * Math.PI) / 12 * 0.15; }
    if (linesRef.current) { linesRef.current.rotation.x = rotationRef.current.x + (pointer.y * Math.PI) / 12 * 0.15; linesRef.current.rotation.y = rotationRef.current.y + (pointer.x * Math.PI) / 12 * 0.15; }
    
    // Bloom entrance animation
    if (groupRef.current && groupRef.current.scale.x < 0.99) {
      groupRef.current.scale.lerp(targetScale, delta * 2.5);
    }
  });

  return (
    <group ref={groupRef} scale={[0, 0, 0]}>
      <points ref={pointsRef}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
        <pointsMaterial size={0.04} color="#6D28D9" transparent opacity={0.6} sizeAttenuation />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[linePositions, 3]} /></bufferGeometry>
        <lineBasicMaterial color="#6D28D9" transparent opacity={0.12} />
      </lineSegments>
    </group>
  );
}

function parseStatValue(value: string) {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return { num: 0, suffix: value };
  return { num: parseInt(match[1], 10), suffix: match[2] };
}

function AnimatedStat({ value, label, reducedMotion, inView }: { value: string; label: string; reducedMotion: boolean; inView: boolean }) {
  const { num, suffix } = parseStatValue(value);
  const isNumeric = !isNaN(num) && value !== suffix;
  const [displayed, setDisplayed] = useState(reducedMotion || !isNumeric ? num : 0);

  useEffect(() => {
    if (!inView || reducedMotion || !isNumeric) { setDisplayed(num); return; }
    const duration = 1200;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 2);
      setDisplayed(Math.floor(eased * num));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reducedMotion, num, isNumeric]);

  return (
    <div className="text-left">
      <div className="text-3xl font-bold tracking-tight text-foreground">{isNumeric ? `${displayed}${suffix}` : value}</div>
      <div className="text-xs font-semibold text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const inView = useInView(statsRef, { once: true, margin: "-80px" });
  
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  
  const [reducedMotion, setReducedMotion] = useState(true);
  const cursorX = useMotionValue(-1000);
  const cursorY = useMotionValue(-1000);
  const [isHoveringHero, setIsHoveringHero] = useState(false);

  // Hover image peek trackers
  const peekX = useMotionValue(-1000);
  const peekY = useMotionValue(-1000);
  const springPeekX = useSpring(peekX, { stiffness: 200, damping: 20 });
  const springPeekY = useSpring(peekY, { stiffness: 200, damping: 20 });
  const [activeProject, setActiveProject] = useState<string | null>(null);

  useEffect(() => { setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  const handleHeroMouseMove = (e: React.MouseEvent) => {
    if (reducedMotion || !heroRef.current) return;
    const { left, top } = heroRef.current.getBoundingClientRect();
    cursorX.set(e.clientX - left);
    cursorY.set(e.clientY - top);
  };

  const handleListMouseMove = (e: React.MouseEvent) => {
    if (reducedMotion) return;
    peekX.set(e.clientX);
    peekY.set(e.clientY);
  };

  useEffect(() => {
    if (!textRef.current) return;
    const chars = textRef.current.querySelectorAll(".char");
    gsap.fromTo(chars, { opacity: 0, y: 15 }, { opacity: 1, y: 0, stagger: 0.04, duration: 0.6, ease: "power2.out", delay: 0.1 });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isDeleting) {
        const next = displayedText.slice(0, -1);
        setDisplayedText(next);
        if (next === "") { setIsDeleting(false); setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length); }
      } else {
        const next = ROLES[currentRoleIndex].slice(0, displayedText.length + 1);
        setDisplayedText(next);
        if (next === ROLES[currentRoleIndex]) { setTimeout(() => setIsDeleting(true), 2000); }
      }
    }, isDeleting ? 40 : 80);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentRoleIndex]);

  return (
    <div className="bg-background text-foreground">
      <section ref={heroRef} onMouseMove={handleHeroMouseMove} onMouseEnter={() => setIsHoveringHero(true)} onMouseLeave={() => setIsHoveringHero(false)} className="relative w-full min-h-[90vh] flex flex-col justify-center overflow-hidden border-b border-border">
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-multiply dark:mix-blend-screen pointer-events-none">
          <Canvas camera={{ position: [0, 0, 8], fov: 60 }} gl={{ antialias: false }}>
            <ambientLight intensity={0.5} />
            <Suspense fallback={null}><NeuralNetwork /></Suspense>
          </Canvas>
        </div>
        <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-primary rounded-full mix-blend-multiply opacity-[0.04] blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] bg-primary rounded-full mix-blend-multiply opacity-[0.02] blur-[100px] pointer-events-none" />

        {!reducedMotion && (
          <motion.div style={{ x: cursorX, y: cursorY, opacity: isHoveringHero ? 1 : 0 }} className="absolute -top-[300px] -left-[300px] w-[600px] h-[600px] bg-primary rounded-full mix-blend-multiply opacity-[0.03] blur-[140px] pointer-events-none transition-opacity duration-500" />
        )}

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pointer-events-none">
          <div className="max-w-3xl pointer-events-auto">
            <div className="flex items-center gap-3 mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
              </span>
              <span className="text-sm font-medium text-foreground">{PERSONAL_INFO.availability}</span>
            </div>
            <h1 ref={textRef} className="text-[clamp(3rem,8vw,5.5rem)] font-black tracking-tighter leading-[1.05] text-foreground mb-6">
              {"Ayan Pathak".split("").map((char, i) => ( <span key={i} className="char inline-block" style={{ opacity: 0 }}>{char === " " ? "\u00A0" : char}</span> ))}
              <span className="text-primary">.</span>
            </h1>
            <div className="h-10 sm:h-12 flex items-center mb-10">
              <p className="text-xl sm:text-2xl font-medium tracking-tight text-muted-foreground">
                I build <span className="text-foreground">{displayedText}</span><span className="animate-pulse text-primary ml-1">|</span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <MagneticPrimaryCTA>
                <Link href="/projects" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-full shadow-subtle hover:shadow-card hover:-translate-y-0.5 transition-all">View Projects <ArrowRight size={16} /></Link>
              </MagneticPrimaryCTA>
              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-card text-foreground font-semibold rounded-full border border-border shadow-subtle hover:bg-secondary transition-colors">Contact Me</Link>
            </div>
            <div ref={statsRef} className="mt-20 flex items-center gap-12">
              {HERO_STATS.map((stat) => ( <AnimatedStat key={stat.label} value={stat.value} label={stat.label} reducedMotion={reducedMotion} inView={inView} /> ))}
            </div>
          </div>
        </div>
      </section>

      <TechMarquee />

      <section className="bg-[#0F1115] text-[#FAFAF8] py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 items-start">
          <div className="max-w-md">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Useful AI, shipped cleanly.</h2>
            <p className="text-[#A1A1AA] text-base leading-relaxed">I focus on projects where model quality, software reliability, and interface clarity all matter simultaneously.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[ { icon: Code2, title: "Model Engineering", text: "Training, evaluation, and iteration across deep learning, NLP, and computer vision workflows." }, { icon: Rocket, title: "Product Delivery", text: "Turning experiments into usable apps with clean interfaces, APIs, Docker, and deployment-ready structure." }, { icon: Briefcase, title: "Team Fit", text: "Comfortable moving between research notes, implementation details, and practical business constraints." } ].map((area) => (
              <div key={area.title} className="group p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
                <div className="mb-5 flex size-10 items-center justify-center rounded-lg bg-primary/20 text-[#FAFAF8]"><area.icon size={18} /></div>
                <h3 className="font-semibold text-lg mb-2">{area.title}</h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">{area.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24 sm:py-32 relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">Featured Work</h2>
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors">View all projects <ArrowRight size={16} /></Link>
        </div>

        <div className="flex flex-col border-t border-border" onMouseMove={handleListMouseMove} onMouseLeave={() => setActiveProject(null)}>
          {featuredProjects.map((project) => (
            <Link 
              key={project.id} 
              href={`/projects?id=${project.id}`} 
              onMouseEnter={() => setActiveProject(project.id)}
              className="group flex flex-col sm:flex-row sm:items-center justify-between py-6 border-b border-border transition-all hover:bg-signal-soft hover:px-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:hover:px-6 rounded-lg sm:rounded-none z-10"
            >
              <div className="flex flex-col gap-1 mb-4 sm:mb-0">
                <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                <span className="text-sm font-medium text-muted-foreground">{project.category}</span>
              </div>
              <div className="flex items-center gap-4 sm:gap-8">
                <div className="hidden md:flex flex-wrap gap-2 justify-end">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium border border-border">{tech}</span>
                  ))}
                </div>
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary group-hover:rotate-45 transition-all duration-300">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Hover Image Peek Component */}
        {!reducedMotion && (
          <motion.div
            className="fixed top-0 left-0 w-[300px] h-[200px] pointer-events-none z-50 rounded-xl overflow-hidden shadow-2xl border border-border bg-card flex items-center justify-center"
            style={{ 
              x: springPeekX, 
              y: springPeekY, 
              translateX: "20px", 
              translateY: "-50%", 
              opacity: activeProject ? 1 : 0,
              scale: activeProject ? 1 : 0.8
            }}
          >
            <AnimatePresence mode="popLayout">
              {activeProject && (
                <motion.div
                  key={activeProject}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
                  className="absolute inset-0"
                >
                  <Image src={featuredProjects.find(p => p.id === activeProject)?.image || ""} alt="Project Preview" fill className="object-cover" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
    </div>
  );
}
// "use client";

// import { useEffect, useRef, useState, useMemo, Suspense } from "react";
// import Link from "next/link";
// import * as THREE from "three";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { Stars } from "@react-three/drei";
// import gsap from "gsap";
// import { ArrowRight, Briefcase, Code2, Download, MapPin, Star, GraduationCap, Mail, Rocket } from "lucide-react";
// import { useInView } from "framer-motion";
// import { PERSONAL_INFO, HERO_STATS } from "@/lib/constants";
// import { PROJECTS } from "@/data/projects";

// const ROLES = ["ML Engineer", "AI Developer", "Data Scientist"];

// const focusAreas = [
//   {
//     icon: Code2,
//     title: "Model Engineering",
//     text: "Training, evaluation, and iteration across deep learning, NLP, and computer vision workflows.",
//   },
//   {
//     icon: Rocket,
//     title: "Product Delivery",
//     text: "Turning experiments into usable apps with clean interfaces, APIs, Docker, and deployment-ready structure.",
//   },
//   {
//     icon: Briefcase,
//     title: "Team Fit",
//     text: "Comfortable moving between research notes, implementation details, and practical business constraints.",
//   },
// ];

// const featuredProjects = PROJECTS.slice(0, 3);

// function seededRandom(seed: number) {
//   const x = Math.sin(seed) * 10000;
//   return x - Math.floor(x);
// }

// // ── 3D Neural Network ─────────────────────────────────────────────────────────
// function NeuralNetwork() {
//   const pointsRef = useRef<THREE.Points>(null);
//   const linesRef  = useRef<THREE.LineSegments>(null);

//   const { positions, linePositions } = useMemo(() => {
//     const particleCount = 400;
//     const maxDistance   = 1.5;
//     const positionsArray = new Float32Array(particleCount * 3);
//     const vectors: THREE.Vector3[] = [];

//     for (let i = 0; i < particleCount; i++) {
//       const x = (seededRandom(i * 3 + 1) - 0.5) * 20;
//       const y = (seededRandom(i * 3 + 2) - 0.5) * 20;
//       const z = (seededRandom(i * 3 + 3) - 0.5) * 20;
//       positionsArray[i * 3]     = x;
//       positionsArray[i * 3 + 1] = y;
//       positionsArray[i * 3 + 2] = z;
//       vectors.push(new THREE.Vector3(x, y, z));
//     }

//     const linesArray: number[] = [];
//     for (let i = 0; i < particleCount; i++) {
//       for (let j = i + 1; j < particleCount; j++) {
//         if (vectors[i].distanceTo(vectors[j]) < maxDistance) {
//           linesArray.push(
//             vectors[i].x, vectors[i].y, vectors[i].z,
//             vectors[j].x, vectors[j].y, vectors[j].z
//           );
//         }
//       }
//     }

//     return {
//       positions:     positionsArray,
//       linePositions: new Float32Array(linesArray),
//     };
//   }, []);

//   const rotationRef = useRef({ x: 0, y: 0 });

//   useFrame((state, delta) => {
//     const { pointer } = state;
//     rotationRef.current.y += delta * 0.05;
//     rotationRef.current.x += delta * 0.02;
//     const finalX = rotationRef.current.x + (pointer.y * Math.PI) / 12 * 0.15;
//     const finalY = rotationRef.current.y + (pointer.x * Math.PI) / 12 * 0.15;
//     if (pointsRef.current) {
//       pointsRef.current.rotation.x = finalX;
//       pointsRef.current.rotation.y = finalY;
//     }
//     if (linesRef.current) {
//       linesRef.current.rotation.x = finalX;
//       linesRef.current.rotation.y = finalY;
//     }
//   });

//   return (
//     <group>
//       <points ref={pointsRef}>
//         <bufferGeometry>
//           <bufferAttribute attach="attributes-position" args={[positions, 3]} />
//         </bufferGeometry>
//         {/* Darker, saturated blue for points so they pop on white */}
//         <pointsMaterial size={0.04} color="#2563eb" transparent opacity={0.7} sizeAttenuation />
//       </points>
//       <lineSegments ref={linesRef}>
//         <bufferGeometry>
//           <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
//         </bufferGeometry>
//         {/* Slightly lighter blue for connections */}
//         <lineBasicMaterial color="#3b82f6" transparent opacity={0.25} />
//       </lineSegments>
//     </group>
//   );
// }

// // ── Count-up animated stat ─────────────────────────────────────────────────────
// function parseStatValue(value: string): { num: number; suffix: string } {
//   const match = value.match(/^(\d+)(.*)$/);
//   if (!match) return { num: 0, suffix: value };
//   return { num: parseInt(match[1], 10), suffix: match[2] };
// }

// function AnimatedStat({
//   value,
//   label,
//   reducedMotion,
//   inView,
// }: {
//   value: string;
//   label: string;
//   reducedMotion: boolean;
//   inView: boolean;
// }) {
//   const { num, suffix } = parseStatValue(value);
//   const isNumeric = !isNaN(num) && value !== suffix;
//   const [displayed, setDisplayed] = useState(reducedMotion || !isNumeric ? num : 0);

//   useEffect(() => {
//     if (!inView || reducedMotion || !isNumeric) {
//       // eslint-disable-next-line react-hooks/set-state-in-effect
//       setDisplayed(num);
//       return;
//     }
//     const duration = 1200;
//     const start    = performance.now();
//     let raf: number;
//     const tick = (now: number) => {
//       const elapsed  = now - start;
//       const progress = Math.min(elapsed / duration, 1);
//       const eased    = 1 - Math.pow(1 - progress, 2); // easeOut quad
//       setDisplayed(Math.floor(eased * num));
//       if (progress < 1) raf = requestAnimationFrame(tick);
//     };
//     raf = requestAnimationFrame(tick);
//     return () => cancelAnimationFrame(raf);
//   }, [inView, reducedMotion, num, isNumeric]);

//   return (
//     <div className="text-center sm:text-left">
//       <div className="text-2xl font-bold text-foreground">
//         {isNumeric ? `${displayed}${suffix}` : value}
//       </div>
//       <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
//     </div>
//   );
// }

// function HeroStats() {
//   const statsRef = useRef<HTMLDivElement>(null);
//   const inView   = useInView(statsRef, { once: true, margin: "-80px" });
//   const [reducedMotion, setReducedMotion] = useState(false);

//   useEffect(() => {
//     // eslint-disable-next-line react-hooks/set-state-in-effect
//     setReducedMotion(
//       window.matchMedia("(prefers-reduced-motion: reduce)").matches
//     );
//   }, []);

//   return (
//     <div
//       ref={statsRef}
//       className="mt-14 flex items-center gap-8 justify-center sm:justify-start"
//     >
//       {HERO_STATS.map((stat) => (
//         <AnimatedStat
//           key={stat.label}
//           value={stat.value}
//           label={stat.label}
//           reducedMotion={reducedMotion}
//           inView={inView}
//         />
//       ))}
//     </div>
//   );
// }

// // ── Main Page ──────────────────────────────────────────────────────────────────
// export default function Home() {
//   const textRef = useRef<HTMLHeadingElement>(null);
//   const name    = "Ayan";

//   const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
//   const [displayedText, setDisplayedText]       = useState("");
//   const [isDeleting, setIsDeleting]             = useState(false);

//   // GSAP staggered name reveal
//   useEffect(() => {
//     if (!textRef.current) return;
//     const chars = textRef.current.querySelectorAll(".char");
//     gsap.fromTo(
//       chars,
//       { opacity: 0, y: 40, rotateX: -90 },
//       {
//         opacity: 1,
//         y: 0,
//         rotateX: 0,
//         stagger: 0.08,
//         duration: 0.9,
//         ease: "back.out(1.7)",
//         delay: 0.3,
//       }
//     );
//   }, []);

//   // Typewriter effect
//   useEffect(() => {
//     const typingSpeed  = 100;
//     const deletingSpeed = 50;
//     const pauseTime    = 1800;
//     const currentRole  = ROLES[currentRoleIndex];

//     const handleType = () => {
//       if (isDeleting) {
//         const next = displayedText.slice(0, -1);
//         setDisplayedText(next);
//         if (next === "") {
//           setIsDeleting(false);
//           setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
//         }
//       } else {
//         const next = currentRole.slice(0, displayedText.length + 1);
//         setDisplayedText(next);
//         if (next === currentRole) {
//           setTimeout(() => setIsDeleting(true), pauseTime);
//           return;
//         }
//       }
//     };

//     const timer = setTimeout(handleType, isDeleting ? deletingSpeed : typingSpeed);
//     return () => clearTimeout(timer);
//   }, [displayedText, isDeleting, currentRoleIndex]);

//   return (
//     <div className="bg-background text-foreground">

//       {/* ── Hero ─────────────────────────────────────────────────────────── */}
//       <section className="relative w-full min-h-[calc(100vh-5rem)] overflow-hidden bg-background text-foreground">
        
//         {/* 3D Canvas Background */}
//         <div className="absolute inset-0 z-0 opacity-40 dark:opacity-75">
//           <Canvas
//             camera={{ position: [0, 0, 8], fov: 60 }}
//             gl={{ antialias: false, powerPreference: "high-performance" }}
//             dpr={[1, 1.5]}
//           >
//             <ambientLight intensity={0.5} />
//             <Suspense fallback={null}>
//               <NeuralNetwork />
//               {/* Stars look great in dark mode, and seamlessly vanish into the white bg in light mode */}
//               <Stars radius={100} depth={50} count={2500} factor={4} saturation={0} fade speed={0.8} />
//             </Suspense>
//           </Canvas>
//         </div>

//         {/* Gradient overlay to ground the bottom of the hero section */}
//         <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-background/40 to-background pointer-events-none" />

//         <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none px-6">
//           <div className="max-w-4xl w-full text-center sm:text-left pointer-events-auto">
//             <p className="text-sm font-semibold tracking-[0.3em] uppercase text-primary mb-6 opacity-80">
//               AI / ML Engineer
//             </p>

//             <h1
//               ref={textRef}
//               className="text-7xl sm:text-9xl font-black tracking-tighter mb-2 flex justify-center sm:justify-start"
//               aria-label={name}
//             >
//               {name.split("").map((char, i) => (
//                 <span
//                   key={i}
//                   className="char inline-block text-transparent bg-clip-text bg-gradient-to-br from-foreground via-foreground to-muted-foreground"
//                   style={{ opacity: 0 }}
//                 >
//                   {char}
//                 </span>
//               ))}
//               <span className="text-primary">.</span>
//             </h1>

//             <div className="h-10 sm:h-14 flex items-center justify-center sm:justify-start mb-10 mt-4">
//               <p className="text-xl sm:text-3xl font-light text-muted-foreground">
//                 I&apos;m{" "}
//                 <span className="font-semibold text-foreground">{displayedText}</span>
//                 <span className="animate-pulse text-primary">|</span>
//               </p>
//             </div>

//             <div className="flex flex-col sm:flex-row items-center gap-4 justify-center sm:justify-start">
//               <Link
//                 href="/projects"
//                 className="group relative inline-flex items-center gap-2 px-7 py-3.5 bg-foreground text-background font-semibold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl hover:shadow-foreground/10"
//               >
//                 <span>View Projects</span>
//                 <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
//               </Link>

//               <Link
//                 href="/certificates"
//                 className="group relative inline-flex items-center gap-2 px-7 py-3.5 bg-primary/10 text-primary font-semibold rounded-full border border-primary/20 backdrop-blur-md overflow-hidden transition-all hover:scale-105 active:scale-95 hover:bg-primary/20 shadow-lg hover:shadow-xl hover:shadow-primary/10"
//               >
//                 <span>View Certificates</span>
//                 <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
//               </Link>

//               <Link
//                 href="/contact"
//                 className="group relative inline-flex items-center gap-2 px-7 py-3.5 bg-transparent text-foreground font-semibold rounded-full border border-foreground/20 overflow-hidden transition-all hover:scale-105 active:scale-95 hover:border-foreground hover:bg-foreground/5 shadow-sm hover:shadow-md"
//               >
//                 <Mail size={16} />
//                 <span>Contact Me</span>
//               </Link>

//               <a
//                 href={PERSONAL_INFO.resumeUrl}
//                 download
//                 className="group inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-lg"
//               >
//                 <Download size={16} />
//                 <span>Resume</span>
//               </a>
//             </div>

//             {/* ── Animated stats ── */}
//             <HeroStats />
//           </div>
//         </div>

//         {/* Scroll indicator */}
//         <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-50 animate-bounce pointer-events-none">
//           <span className="text-xs uppercase tracking-widest mb-2 text-muted-foreground">Scroll</span>
//           <div className="w-[1px] h-10 bg-gradient-to-b from-foreground/60 to-transparent" />
//         </div>
//       </section>

//       {/* ── Info strip ───────────────────────────────────────────────────── */}
//       <section className="border-y border-border bg-secondary/30 backdrop-blur-sm">
//         <div className="max-w-7xl mx-auto px-6 py-7 grid grid-cols-2 lg:grid-cols-4 gap-5">
//           {[
//             { icon: Briefcase,      label: "Experience",  value: "ML Intern at Aurionpro" },
//             { icon: GraduationCap,  label: "Degree",      value: "B.E. CSE AI/ML, 2027" },
//             { icon: Code2,          label: "Tools",       value: "Python, PyTorch, Next.js, Docker" },
//             { icon: Rocket,         label: "Deployment",  value: "Vercel and Docker ready" },
//           ].map((item) => (
//             <div key={item.label} className="flex items-start gap-3">
//               <div className="mt-0.5 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20">
//                 <item.icon size={17} />
//               </div>
//               <div>
//                 <p className="text-xs uppercase tracking-widest text-muted-foreground">{item.label}</p>
//                 <p className="mt-1 text-sm font-semibold text-foreground leading-snug">{item.value}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ── Recruiter snapshot ───────────────────────────────────────────── */}
//       <section className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 items-start">
//         <div>
//           <p className="text-sm font-semibold tracking-[0.3em] uppercase text-primary mb-3">Recruiter Snapshot</p>
//           <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground mb-4">
//             Quick signal for hiring teams.
//           </h2>
//           <p className="text-muted-foreground leading-relaxed max-w-xl">
//             A focused view of what I am targeting, where I am based, and the strengths I can bring to AI/ML teams.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//           {[
//             { icon: Briefcase,     label: "Availability", value: PERSONAL_INFO.availability },
//             { icon: MapPin,         label: "Location",     value: PERSONAL_INFO.location },
//             { icon: Star,     label: "Target Roles", value: PERSONAL_INFO.targetRoles.join(", ") },
//             { icon: GraduationCap, label: "Graduation",   value: PERSONAL_INFO.graduationYear },
//           ].map((item) => (
//             <div key={item.label} className="rounded-xl border border-border bg-card p-5 shadow-sm">
//               <div className="flex items-center gap-2 text-primary mb-3">
//                 <item.icon size={16} />
//                 <span className="text-xs font-semibold uppercase tracking-widest">{item.label}</span>
//               </div>
//               <p className="text-foreground font-semibold leading-relaxed">{item.value}</p>
//             </div>
//           ))}

//           <div className="sm:col-span-2 rounded-xl border border-border bg-card p-5 shadow-sm">
//             <div className="flex items-center gap-2 text-primary mb-4">
//               <Code2 size={16} />
//               <span className="text-xs font-semibold uppercase tracking-widest">Strongest Skills</span>
//             </div>
//             <div className="flex flex-wrap gap-2">
//               {PERSONAL_INFO.strongestSkills.map((skill) => (
//                 <span
//                   key={skill}
//                   className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-sm border border-primary/20"
//                 >
//                   {skill}
//                 </span>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ── Build direction ──────────────────────────────────────────────── */}
//       <section className="border-y border-border bg-secondary/30">
//         <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
//           <div>
//             <p className="text-sm font-semibold tracking-[0.3em] uppercase text-primary mb-3">Build Direction</p>
//             <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground mb-4">
//               Useful AI, shipped cleanly.
//             </h2>
//             <p className="text-muted-foreground leading-relaxed max-w-xl">
//               I like projects where model quality, software reliability, and interface clarity all matter at the same time.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             {focusAreas.map((area) => (
//               <div key={area.title} className="rounded-xl border border-border bg-card p-5 shadow-sm">
//                 <div className="mb-5 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20">
//                   <area.icon size={18} />
//                 </div>
//                 <h3 className="text-foreground font-bold mb-2">{area.title}</h3>
//                 <p className="text-sm text-muted-foreground leading-relaxed">{area.text}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── Featured projects ────────────────────────────────────────────── */}
//       <section className="max-w-7xl mx-auto px-6 py-24">
//         <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
//           <div>
//             <p className="text-sm font-semibold tracking-[0.3em] uppercase text-primary mb-3">Featured Work</p>
//             <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground">Selected project signals.</h2>
//           </div>
//           <Link
//             href="/projects"
//             className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
//           >
//             View all projects
//             <ArrowRight size={16} />
//           </Link>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
//           {featuredProjects.map((project) => (
//             <Link
//               key={project.id}
//               href="/projects"
//               className="group rounded-xl border border-border bg-card shadow-sm p-5 transition-colors hover:border-primary/40 hover:shadow-md"
//             >
//               <div className="flex items-center justify-between gap-3 mb-5">
//                 <span className="text-xs font-semibold uppercase tracking-widest text-primary">
//                   {project.category}
//                 </span>
//                 <ArrowRight
//                   size={16}
//                   className="text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
//                 />
//               </div>
//               <h3 className="text-lg font-bold text-foreground mb-2">{project.title}</h3>
//               <p className="text-sm text-muted-foreground leading-relaxed mb-5">{project.description}</p>
//               <div className="flex flex-wrap gap-1.5">
//                 {project.techStack.slice(0, 3).map((tech) => (
//                   <span
//                     key={tech}
//                     className="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs border border-primary/20"
//                   >
//                     {tech}
//                   </span>
//                 ))}
//               </div>
//             </Link>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// }