"use client";

import { useRef, useState, Suspense, useEffect } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useMotionValue, useSpring, Variants } from "framer-motion";
import { Send, MapPin, Loader2, Mail } from "lucide-react";
import { track } from "@vercel/analytics";
import { SiGithub } from "react-icons/si"; 
import { FaLinkedin } from "react-icons/fa";
import { toast } from "sonner";
import { PERSONAL_INFO } from "@/lib/constants";

const BENTO_CARD = "bg-white/5 border border-white/10 rounded-2xl p-8 sm:p-10 shadow-2xl hover:bg-white/[0.07] transition-colors duration-300";

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut", delay: i * 0.05 }
  })
};

function MagneticCTA({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reducedMotion || !ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    x.set((clientX - (left + width / 2)) * 0.15);
    y.set((clientY - (top + height / 2)) * 0.15);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} style={{ x: springX, y: springY }} className="inline-block w-full">
      {children}
    </motion.div>
  );
}

function GlobeModel() {
  const globeRef = useRef<THREE.Mesh>(null);
  const earthTexture = useLoader(THREE.TextureLoader, "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg");
  
  const lat = 18.9, lon = 72.8, radius = 2;
  const phi = (90 - lat) * (Math.PI / 180), theta = (lon + 180) * (Math.PI / 180);
  const markerX = -(radius + 0.06) * Math.sin(phi) * Math.cos(theta);
  const markerY = (radius + 0.06) * Math.cos(phi);
  const markerZ = (radius + 0.06) * Math.sin(phi) * Math.sin(theta);

  useFrame((_, delta) => { 
    if (globeRef.current) globeRef.current.rotation.y += delta * 0.06; 
  });

  return (
    <group ref={globeRef} rotation={[0.1, Math.PI * 0.8, 0]}>
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshStandardMaterial map={earthTexture} roughness={0.4} metalness={0.1} />
      </mesh>
      <group position={[markerX, markerY, markerZ]}>
        <mesh><sphereGeometry args={[0.07, 16, 16]} /><meshBasicMaterial color="#6D28D9" /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}><ringGeometry args={[0.1, 0.14, 32]} /><meshBasicMaterial color="#6D28D9" transparent opacity={0.4} side={THREE.DoubleSide} /></mesh>
      </group>
    </group>
  );
}

function GlobeFallback() {
  return <mesh><sphereGeometry args={[2, 32, 32]} /><meshBasicMaterial color="#3f3f46" wireframe /></mesh>;
}

const formSchema = z.object({ name: z.string().min(2, "Name must be at least 2 characters"), email: z.string().email("Enter a valid email address"), message: z.string().min(10, "Message must be at least 10 characters") });
type FormData = z.infer<typeof formSchema>;

const socialLinks = [
  { label: "GitHub", href: PERSONAL_INFO.github, icon: SiGithub },
  { label: "LinkedIn", href: PERSONAL_INFO.linkedin, icon: FaLinkedin },
  { label: "Email", href: `mailto:${PERSONAL_INFO.email}`, icon: Mail },
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(formSchema) });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!response.ok) throw new Error("Failed to send");
      toast.success("Message sent! I'll get back to you soon.");
      track("contact_form_submitted");
      reset();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F1115] text-[#FAFAF8] pt-32 pb-24 selection:bg-primary/30">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants}>
            <p className="text-xs font-bold tracking-widest uppercase text-[#A1A1AA] mb-4">Get In Touch</p>
            <h1 className="text-5xl sm:text-7xl font-black tracking-tighter text-[#FAFAF8] mb-6">Let&apos;s Connect<span className="text-primary">.</span></h1>
            <p className="text-[#A1A1AA] text-lg leading-relaxed max-w-md">Whether you&apos;re discussing an AI role, a collaborative project, or just want to say hi — my inbox is open.</p>
          </motion.div>

          <motion.div custom={1} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className={`${BENTO_CARD} h-[380px] w-full relative !p-0 overflow-hidden cursor-grab active:cursor-grabbing`}>
            <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} gl={{ antialias: true }} dpr={[1, 1.5]}>
              <ambientLight intensity={1.0} />
              <directionalLight position={[5, 3, 5]} intensity={2.0} />
              <Suspense fallback={<GlobeFallback />}><GlobeModel /></Suspense>
              <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
            </Canvas>
            <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FAFAF8] bg-[#0F1115]/80 backdrop-blur-md px-3 py-2 rounded-md border border-white/10 shadow-xl">
              <MapPin size={12} className="text-primary" /> Mumbai, India
            </div>
          </motion.div>

          <motion.div custom={2} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <motion.a key={link.label} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label} className="p-4 bg-white/5 shadow-xl border border-white/10 rounded-xl text-[#FAFAF8] hover:bg-white/10 hover:text-primary transition-colors">
                <link.icon size={20} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        <motion.div custom={3} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className={BENTO_CARD}>
          <h2 className="text-3xl font-bold text-[#FAFAF8] mb-2 tracking-tight">Send a Message</h2>
          <p className="text-[#A1A1AA] text-base mb-10">I typically respond within 24 hours.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-[#A1A1AA]">Name</label>
              <input {...register("name")} id="name" className="w-full bg-white/5 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-5 py-4 text-[#FAFAF8] text-sm font-medium outline-none transition-all shadow-sm placeholder:text-[#A1A1AA]/50" placeholder="Your name" />
              {errors.name && <span className="text-destructive text-xs font-bold mt-1">{errors.name.message}</span>}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-[#A1A1AA]">Email</label>
              <input {...register("email")} id="email" type="email" className="w-full bg-white/5 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-5 py-4 text-[#FAFAF8] text-sm font-medium outline-none transition-all shadow-sm placeholder:text-[#A1A1AA]/50" placeholder="you@example.com" />
              {errors.email && <span className="text-destructive text-xs font-bold mt-1">{errors.email.message}</span>}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-[#A1A1AA]">Message</label>
              <textarea {...register("message")} id="message" rows={5} className="w-full bg-white/5 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-5 py-4 text-[#FAFAF8] text-sm font-medium outline-none transition-all resize-none shadow-sm placeholder:text-[#A1A1AA]/50" placeholder="Tell me about your project or opportunity..." />
              {errors.message && <span className="text-destructive text-xs font-bold mt-1">{errors.message.message}</span>}
            </div>
            <MagneticCTA>
              <button type="submit" disabled={isSubmitting} className="mt-4 flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary/90 disabled:opacity-50 text-white font-bold py-4 rounded-xl transition-all shadow-xl">
                {isSubmitting ? <><Loader2 size={18} className="animate-spin" /> Sending...</> : <>Send Message <Send size={18} /></>}
              </button>
            </MagneticCTA>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
// "use client";

// import { useRef, useState, Suspense, useEffect } from "react";
// import { Canvas, useFrame, useLoader } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";
// import * as THREE from "three";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";
// import { motion, useMotionValue, useSpring, Variants } from "framer-motion";
// import { Send, MapPin, Loader2, Mail } from "lucide-react";
// import { track } from "@vercel/analytics";
// import { SiGithub } from "react-icons/si"; 
// import { FaLinkedin } from "react-icons/fa";
// import { toast } from "sonner";
// import { PERSONAL_INFO } from "@/lib/constants";

// const BENTO_CARD = "bg-white/5 border border-white/10 rounded-2xl p-8 sm:p-10 shadow-2xl hover:bg-white/[0.07] transition-colors duration-300";

// const fadeUpVariants: Variants = { hidden: { opacity: 0, y: 24 }, visible: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut", delay: i * 0.05 } }) };

// function MagneticCTA({ children }: { children: React.ReactNode }) {
//   const ref = useRef<HTMLDivElement>(null);
//   const x = useMotionValue(0); const y = useMotionValue(0);
//   const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
//   const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });
//   const [reducedMotion, setReducedMotion] = useState(true);

//   useEffect(() => { setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

//   const handleMouseMove = (e: React.MouseEvent) => {
//     if (reducedMotion || !ref.current) return;
//     const { clientX, clientY } = e; const { height, width, left, top } = ref.current.getBoundingClientRect();
//     x.set((clientX - (left + width / 2)) * 0.15); y.set((clientY - (top + height / 2)) * 0.15);
//   };
//   const handleMouseLeave = () => { x.set(0); y.set(0); };

//   return <motion.div ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} style={{ x: springX, y: springY }} className="inline-block w-full">{children}</motion.div>;
// }

// function GlobeModel() {
//   const globeRef = useRef<THREE.Mesh>(null);
//   const earthTexture = useLoader(THREE.TextureLoader, "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg");
  
//   const lat = 18.9, lon = 72.8, radius = 2;
//   const phi = (90 - lat) * (Math.PI / 180), theta = (lon + 180) * (Math.PI / 180);
//   const markerX = -(radius + 0.06) * Math.sin(phi) * Math.cos(theta), markerY = (radius + 0.06) * Math.cos(phi), markerZ = (radius + 0.06) * Math.sin(phi) * Math.sin(theta);
//   const targetScale = new THREE.Vector3(1, 1, 1);

//   useFrame((_, delta) => { 
//     if (globeRef.current) {
//       globeRef.current.rotation.y += delta * 0.06; 
//       // Bloom Entrance
//       if (globeRef.current.scale.x < 0.99) globeRef.current.scale.lerp(targetScale, delta * 2.5);
//     }
//   });

//   return (
//     <group ref={globeRef} rotation={[0.1, Math.PI * 0.8, 0]} scale={[0,0,0]}>
//       <mesh><sphereGeometry args={[radius, 64, 64]} /><meshStandardMaterial map={earthTexture} roughness={0.4} metalness={0.1} /></mesh>
//       <group position={[markerX, markerY, markerZ]}>
//         <mesh><sphereGeometry args={[0.07, 16, 16]} /><meshBasicMaterial color="#6D28D9" /></mesh>
//         <mesh rotation={[Math.PI / 2, 0, 0]}><ringGeometry args={[0.1, 0.14, 32]} /><meshBasicMaterial color="#6D28D9" transparent opacity={0.4} side={THREE.DoubleSide} /></mesh>
//       </group>
//     </group>
//   );
// }

// function GlobeFallback() { return <mesh><sphereGeometry args={[2, 32, 32]} /><meshBasicMaterial color="#3f3f46" wireframe /></mesh>; }

// const formSchema = z.object({ name: z.string().min(2, "Name must be at least 2 characters"), email: z.string().email("Enter a valid email address"), message: z.string().min(10, "Message must be at least 10 characters") });
// type FormData = z.infer<typeof formSchema>;

// const socialLinks = [
//   { label: "GitHub", href: PERSONAL_INFO.github, icon: SiGithub },
//   { label: "LinkedIn", href: PERSONAL_INFO.linkedin, icon: FaLinkedin },
//   { label: "Email", href: `mailto:${PERSONAL_INFO.email}`, icon: Mail },
// ];

// export default function Contact() {
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(formSchema) });

//   const onSubmit = async (data: FormData) => {
//     setIsSubmitting(true);
//     try {
//       const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
//       if (!response.ok) throw new Error("Failed to send");
//       toast.success("Message sent! I'll get back to you soon."); track("contact_form_submitted"); reset();
//     } catch (err) { toast.error(err instanceof Error ? err.message : "Something went wrong."); } finally { setIsSubmitting(false); }
//   };

//   return (
//     <div className="min-h-screen bg-[#0F1115] text-[#FAFAF8] pt-32 pb-24 selection:bg-primary/30">
//       <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
//         <div className="flex flex-col gap-8">
//           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants}>
//             <p className="text-xs font-bold tracking-widest uppercase text-[#A1A1AA] mb-4">Get In Touch</p>
//             <h1 className="text-5xl sm:text-7xl font-black tracking-tighter text-[#FAFAF8] mb-6">Let&apos;s Connect<span className="text-primary">.</span></h1>
//             <p className="text-[#A1A1AA] text-lg leading-relaxed max-w-md">Whether you&apos;re discussing an AI role, a collaborative project, or just want to say hi — my inbox is open.</p>
//           </motion.div>

//           <motion.div custom={1} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className={`${BENTO_CARD} h-[380px] w-full relative !p-0 overflow-hidden cursor-grab active:cursor-grabbing`}>
//             <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} gl={{ antialias: true }} dpr={[1, 1.5]}>
//               <ambientLight intensity={1.0} /><directionalLight position={[5, 3, 5]} intensity={2.0} />
//               <Suspense fallback={<GlobeFallback />}><GlobeModel /></Suspense>
//               <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
//             </Canvas>
//             <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FAFAF8] bg-[#0F1115]/80 backdrop-blur-md px-3 py-2 rounded-md border border-white/10 shadow-xl"><MapPin size={12} className="text-primary" /> Mumbai, India</div>
//           </motion.div>

//           <motion.div custom={2} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className="flex items-center gap-4">
//             {socialLinks.map((link) => <motion.a key={link.label} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label} className="p-4 bg-white/5 shadow-xl border border-white/10 rounded-xl text-[#FAFAF8] hover:bg-white/10 hover:text-primary transition-colors"><link.icon size={20} /></motion.a>)}
//           </motion.div>
//         </div>

//         <motion.div custom={3} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }} variants={fadeUpVariants} className={BENTO_CARD}>
//           <h2 className="text-3xl font-bold text-[#FAFAF8] mb-2 tracking-tight">Send a Message</h2>
//           <p className="text-[#A1A1AA] text-base mb-10">I typically respond within 24 hours.</p>
//           <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
//             <div className="flex flex-col gap-2">
//               <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-[#A1A1AA]">Name</label>
//               <input {...register("name")} id="name" className="w-full bg-white/5 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-5 py-4 text-[#FAFAF8] text-sm font-medium outline-none transition-all shadow-sm placeholder:text-[#A1A1AA]/50" placeholder="Your name" />
//               {errors.name && <span className="text-destructive text-xs font-bold mt-1">{errors.name.message}</span>}
//             </div>
//             <div className="flex flex-col gap-2">
//               <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-[#A1A1AA]">Email</label>
//               <input {...register("email")} id="email" type="email" className="w-full bg-white/5 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-5 py-4 text-[#FAFAF8] text-sm font-medium outline-none transition-all shadow-sm placeholder:text-[#A1A1AA]/50" placeholder="you@example.com" />
//               {errors.email && <span className="text-destructive text-xs font-bold mt-1">{errors.email.message}</span>}
//             </div>
//             <div className="flex flex-col gap-2">
//               <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-[#A1A1AA]">Message</label>
//               <textarea {...register("message")} id="message" rows={5} className="w-full bg-white/5 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary rounded-xl px-5 py-4 text-[#FAFAF8] text-sm font-medium outline-none transition-all resize-none shadow-sm placeholder:text-[#A1A1AA]/50" placeholder="Tell me about your project or opportunity..." />
//               {errors.message && <span className="text-destructive text-xs font-bold mt-1">{errors.message.message}</span>}
//             </div>
//             <MagneticCTA>
//               <button type="submit" disabled={isSubmitting} className="mt-4 flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary/90 disabled:opacity-50 text-white font-bold py-4 rounded-xl transition-all shadow-xl">
//                 {isSubmitting ? <><Loader2 size={18} className="animate-spin" /> Sending...</> : <>Send Message <Send size={18} /></>}
//               </button>
//             </MagneticCTA>
//           </form>
//         </motion.div>
//       </div>
//     </div>
//   );
// }