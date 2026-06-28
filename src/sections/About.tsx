"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RollText } from "@/components/RollText";
import Image from "next/image";
import { DescrambleText } from "@/components/DescrambleText";
const TILE_IMAGES = {
  education:
    "/assets/resized-images/Research Paper.png", // Using research paper for university
  work:
    "/assets/Me.jpeg",
  location:
    "/assets/India-Gate-Delhi-.jpg",
  mindset:
    "/assets/resized-images/Web-Dev-New.png", // Web Dev image for Craft
  default:
    "/assets/shubham.jpeg", // Default to selfie
} as const;

type TileKey = keyof typeof TILE_IMAGES;

export function About() {
  const [activeTile, setActiveTile] = useState<TileKey | null>(null);
  const currentImage = activeTile ? TILE_IMAGES[activeTile] : TILE_IMAGES.default;

  const craftImages = [
    { src: "/assets/resized-images/Cafe.png", label: "Cafe" },
    { src: "/assets/resized-images/Research Paper.png", label: "Research Paper" },
    { src: "/assets/resized-images/SaIon.png", label: "Salon" },
    { src: "/assets/resized-images/Salon.png", label: "Salon" },
    { src: "/assets/resized-images/Web-Dev-New.png", label: "Web Dev" },
    { src: "/assets/resized-images/Yoga.png", label: "Yoga" },
  ];

  const [craftImageIndex, setCraftImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCraftImageIndex((prev) => (prev + 1) % craftImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [craftImages.length]);

  return (
    <section
      id="about"
      className="mx-auto max-w-5xl px-4 pb-32 pt-0"
      style={{ scrollMarginTop: "120px" }}
    >
      <div className="mb-10 text-center">
        <h2 className="group cursor-default w-fit mx-auto text-3xl font-bold sm:text-5xl md:text-6xl">
          <RollText><DescrambleText text="About" /></RollText> <span className="text-gradient-shimmer"><DescrambleText text="Me" /></span>
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:grid-rows-[9rem_auto_9rem]">
        
        {/* Mobile Profile Name Card */}
        <article className="md:hidden col-span-1 row-span-1 bg-linear-to-br from-(--card) to-(--card-border) border border-(--card-border) hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/10 transition-all duration-300 rounded-2xl relative overflow-hidden group w-full h-full p-6">
          <div className="flex flex-col justify-center items-center text-center h-full relative z-10 w-full gap-1">
            <div className="group cursor-default flex flex-col items-center w-fit pb-2 relative">
              {/* Primary Layer */}
              <div className="flex flex-col items-center transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-6 group-hover:opacity-0 group-hover:scale-95">
                <div className="flex justify-center text-3xl font-black tracking-tighter leading-[1.1] text-(--foreground)">
                  <div className="inline-block -mr-[0.06em]">S</div>
                  <div className="inline-block -mr-[0.08em]">H</div>
                  <div className="inline-block">U</div>
                  <div className="inline-block">B</div>
                  <div className="inline-block">H</div>
                  <div className="inline-block">A</div>
                  <div className="inline-block">M</div>
                </div>
                <div className="flex justify-center text-3xl font-black tracking-tighter leading-[1.1] text-(--foreground)">
                  <div className="inline-block">J</div>
                  <div className="inline-block">H</div>
                  <div className="inline-block">A</div>
                </div>
              </div>

              {/* Secondary Layer (Purple/Gradient) */}
              <div className="flex flex-col items-center absolute left-1/2 top-0 -translate-x-1/2 translate-y-6 opacity-0 scale-95 transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0 group-hover:opacity-100 group-hover:scale-100 w-full pointer-events-none">
                <div className="flex justify-center text-3xl font-black tracking-tighter leading-[1.1] text-gradient-shimmer animate-pulse-glow-accent">
                  <div className="inline-block -mr-[0.06em]">S</div>
                  <div className="inline-block -mr-[0.08em]">H</div>
                  <div className="inline-block">U</div>
                  <div className="inline-block">B</div>
                  <div className="inline-block">H</div>
                  <div className="inline-block">A</div>
                  <div className="inline-block">M</div>
                </div>
                <div className="flex justify-center text-3xl font-black tracking-tighter leading-[1.1] text-gradient-shimmer animate-pulse-glow-accent">
                  <div className="inline-block">J</div>
                  <div className="inline-block">H</div>
                  <div className="inline-block">A</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 -mt-1">
              <div className="h-px w-12 bg-(--foreground)/20"></div>
              <span className="text-[10px] font-mono text-(--muted) uppercase tracking-[0.2em] opacity-80">
                ICE Graduate
              </span>
            </div>
          </div>
        </article>

        {/* Desktop Profile Name Card */}
        <article className="hidden md:flex col-span-1 row-span-1 md:col-start-1 md:row-start-1 bg-linear-to-br from-(--card) to-(--card-border) border border-(--card-border) hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/10 transition-all duration-300 backdrop-blur-md rounded-2xl relative overflow-hidden group w-full h-full p-7">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <div className="w-full h-full blur-3xl bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2)_0%,transparent_70%)] mix-blend-overlay"></div>
          </div>
          <div className="flex flex-col justify-center items-center text-center h-full relative z-10 w-full gap-1">
            <div className="group cursor-default flex flex-col items-center w-fit pb-2 relative">
              {/* Primary Layer */}
              <div className="flex flex-col items-center transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-6 group-hover:opacity-0 group-hover:scale-95">
                <div className="flex justify-center text-4xl font-black tracking-tighter leading-[1.1] text-(--foreground) animate-pulse-glow">
                  <div className="inline-block">S</div>
                  <div className="inline-block -mr-[0.06em]">H</div>
                  <div className="inline-block">U</div>
                  <div className="inline-block">B</div>
                  <div className="inline-block">H</div>
                  <div className="inline-block">A</div>
                  <div className="inline-block">M</div>
                </div>
                <div className="flex justify-center text-4xl font-black tracking-tighter leading-[1.1] text-(--foreground) animate-pulse-glow">
                  <div className="inline-block">J</div>
                  <div className="inline-block">H</div>
                  <div className="inline-block">A</div>
                </div>
              </div>

              {/* Secondary Layer (Purple/Gradient) */}
              <div className="flex flex-col items-center absolute left-1/2 top-0 -translate-x-1/2 translate-y-6 opacity-0 scale-95 transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0 group-hover:opacity-100 group-hover:scale-100 w-full pointer-events-none">
                <div className="flex justify-center text-4xl font-black tracking-tighter leading-[1.1] text-gradient-shimmer animate-pulse-glow-accent">
                  <div className="inline-block">S</div>
                  <div className="inline-block -mr-[0.06em]">H</div>
                  <div className="inline-block">U</div>
                  <div className="inline-block">B</div>
                  <div className="inline-block">H</div>
                  <div className="inline-block">A</div>
                  <div className="inline-block">M</div>
                </div>
                <div className="flex justify-center text-4xl font-black tracking-tighter leading-[1.1] text-gradient-shimmer animate-pulse-glow-accent">
                  <div className="inline-block">J</div>
                  <div className="inline-block">H</div>
                  <div className="inline-block">A</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 -mt-1">
              <div className="h-px w-12 bg-(--foreground)/20"></div>
              <span className="text-[10px] font-mono text-(--muted) uppercase tracking-[0.2em] opacity-80">
                ICE Graduate
              </span>
            </div>
          </div>
        </article>

        {/* Mobile Portrait Image */}
        <article className="md:hidden aspect-square col-span-1 row-span-1 rounded-2xl overflow-hidden border border-(--card-border) hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/10 transition-all duration-300 relative w-full group">
          <Image
            src={TILE_IMAGES.default}
            alt="Center"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw"
          />
        </article>

        {/* Overlapping Cards - Paper Pull-Up from Folder */}
        <article
          className="col-span-2 row-span-1 rounded-2xl border border-(--card-border) bg-linear-to-br from-[#0a0a0a] to-[#111] relative overflow-hidden group w-full h-[150px] md:h-full flex flex-col md:col-start-2 md:col-span-2 md:row-start-1 transition-all duration-300 hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/10"
        >
          {/* "Hover to read more" badge */}
          <div className="absolute top-2 md:top-2 left-0 right-0 flex justify-center z-30 pointer-events-none transition-opacity duration-300 md:group-hover:opacity-0 delay-100">
            <span className="text-[8px] uppercase tracking-[0.2em] text-violet-400/50 font-medium bg-[#111]/50 backdrop-blur-sm px-3 py-1 rounded-full border border-violet-500/10">
              Hover to read more
            </span>
          </div>

          <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
            <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, white 0.5px, transparent 0.5px)", backgroundSize: "24px 24px" }}></div>
          </div>

          {/* Cards Container */}
          <div className="w-full h-full flex justify-center items-end px-2 relative z-10 overflow-hidden rounded-2xl">
            
            {/* Society Card (Left) */}
            <div className="w-1/3 h-40 md:h-44 -mr-6 z-10 bg-[#111] border border-white/10 border-b-0 rounded-t-xl p-3 pr-6 md:p-4 flex flex-col justify-start shadow-[0_-5px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_-5px_35px_rgba(139,92,246,0.5)] hover:border-violet-500/50 transition-all duration-300 relative group/card overflow-hidden translate-y-[90px] md:translate-y-[100px] hover:translate-y-[50px] md:hover:translate-y-[60px] cursor-default">
              <div className="absolute top-0 left-1/4 right-1/4 h-px bg-linear-to-r from-transparent via-violet-500/50 to-transparent opacity-100 md:opacity-0 md:group-hover/card:opacity-100 transition-opacity duration-300"></div>
              <div className="mt-1 relative z-10">
                <span className="block text-[10px] font-bold text-white leading-tight uppercase opacity-90 mb-1">Society</span>
                {/* Mobile Text */}
                <span className="block md:hidden text-[8px] sm:text-[9px] text-white/50 leading-tight mt-1.5 opacity-70 hyphens-auto text-pretty">
                  Active member of Geeks for Geeks (GFG). Collaborating on programming events.
                </span>
                {/* Desktop Text with Hover Mask Reveal */}
                <span className="hidden md:block text-[10px] text-white/50 leading-snug mt-2 opacity-50 group-hover/card:opacity-100 transition-all duration-300 mask-[linear-gradient(to_bottom,black_0%,black_15%,transparent_70%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_15%,transparent_70%)] group-hover/card:mask-none group-hover/card:[-webkit-mask-image:none]">
                  Active member of Geeks for Geeks (GFG). Collaborating with peers on technical challenges and programming events.
                </span>
              </div>
            </div>

            {/* University Card (Center) */}
            <div className="w-2/5 h-44 md:h-48 z-20 bg-[#131313] border border-white/10 border-b-0 rounded-t-xl p-3 md:p-5 flex flex-col justify-start shadow-[0_-5px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_-5px_35px_rgba(139,92,246,0.5)] hover:border-violet-500/50 transition-all duration-300 relative group/card overflow-hidden translate-y-[90px] md:translate-y-[95px] hover:translate-y-[70px] md:hover:translate-y-[60px] cursor-default">
              <div className="absolute top-0 left-1/4 right-1/4 h-px bg-linear-to-r from-transparent via-violet-500/50 to-transparent opacity-100 md:opacity-0 md:group-hover/card:opacity-100 transition-opacity duration-300"></div>
              <div className="mt-2 relative z-10 text-center">
                <span className="block text-[12px] font-black text-white leading-none mb-1.5 uppercase tracking-tight">University</span>
                {/* Mobile Text */}
                <span className="block md:hidden text-[8px] sm:text-[9px] text-white/50 leading-tight mt-1.5 opacity-70 hyphens-auto text-pretty">
                  B.Tech ICE graduate with a minor in Computer Science.
                </span>
                {/* Desktop Text with Hover Mask Reveal */}
                <span className="hidden md:block text-[10px] text-white/50 leading-snug mt-2 opacity-50 group-hover/card:opacity-100 transition-all duration-300 mask-[linear-gradient(to_bottom,black_0%,black_15%,transparent_80%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_15%,transparent_80%)] group-hover/card:mask-none group-hover/card:[-webkit-mask-image:none]">
                  B.Tech ICE graduate with a minor in Computer Science. Building a strong foundation in modern engineering.
                </span>
              </div>
            </div>

            {/* Certifications Card (Right) */}
            <div className="w-1/3 h-40 md:h-44 -ml-6 z-10 bg-[#111] border border-white/10 border-b-0 rounded-t-xl p-3 pl-6 md:p-4 flex flex-col justify-start text-right shadow-[0_-5px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_-5px_35px_rgba(139,92,246,0.5)] hover:border-violet-500/50 transition-all duration-300 relative group/card overflow-hidden translate-y-[90px] md:translate-y-[100px] hover:translate-y-[50px] md:hover:translate-y-[60px] cursor-default">
              <div className="absolute top-0 left-1/4 right-1/4 h-px bg-linear-to-r from-transparent via-violet-500/50 to-transparent opacity-100 md:opacity-0 md:group-hover/card:opacity-100 transition-opacity duration-300"></div>
              <div className="mt-1 relative z-10">
                <span className="block text-[10px] font-bold text-white leading-tight uppercase opacity-90 mb-1">Certifications</span>
                {/* Mobile Text */}
                <span className="block md:hidden text-[8px] sm:text-[9px] text-white/50 leading-tight mt-1.5 opacity-70 hyphens-auto text-pretty">
                  Intel AI/ML, AWS Prompt Engineering, Microsoft Azure AI, and PLC/IoT STCs.
                </span>
                {/* Desktop Text with Hover Mask Reveal */}
                <span className="hidden md:block text-[10px] text-white/50 leading-snug mt-2 opacity-50 group-hover/card:opacity-100 transition-all duration-300 mask-[linear-gradient(to_bottom,black_0%,black_15%,transparent_70%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_15%,transparent_70%)] group-hover/card:mask-none group-hover/card:[-webkit-mask-image:none]">
                  Intel AI/ML/DL, AWS Prompt Engineering, Microsoft Azure AI Essentials, and PLC & IoT Short Term Courses.
                </span>
              </div>
            </div>

          </div>
        </article>

        {/* Editorial Services (Mindset Style) */}
        <article
          onMouseEnter={() => setActiveTile("mindset")}
          onMouseLeave={() => setActiveTile(null)}
          className="col-span-1 row-span-2 md:col-start-3 md:row-start-2 bg-linear-to-br from-(--card) to-(--card-border) border border-(--card-border) backdrop-blur-sm rounded-2xl flex flex-col h-full w-full overflow-hidden relative group hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/10 transition-all duration-200"
        >
          <div className="p-3 md:p-3.5 pb-2 md:pb-0 flex flex-col gap-2 z-20 shrink-0">
            <div>
              <h3 className="group cursor-default text-base font-bold text-(--foreground) mb-1"><RollText>My Craft</RollText></h3>
              <div className="h-0.5 w-8 bg-violet-500/50 rounded-full"></div>
            </div>
            <div className="text-sm sm:text-base text-(--muted) leading-snug text-pretty hyphens-auto overflow-y-auto pr-1 flex flex-col gap-1.5">
              <p>
                My craft is engineering intelligence. Whether I am training a deep learning model, programming PLC-controlled machinery at a steel plant, or building AI-powered applications, I focus on clean architectures, efficient algorithms, and bridging the gap between software and hardware.
              </p>
            </div>
          </div>
          <div className="flex-1 relative flex items-center justify-center px-2 py-0 pb-3 md:pb-0 overflow-hidden">
            <div className="relative w-full h-full flex items-center justify-center" style={{ perspective: "1000px" }}>
              {craftImages.map((img, idx) => {
                let diff = idx - craftImageIndex;
                if (diff > craftImages.length / 2) diff -= craftImages.length;
                if (diff < -craftImages.length / 2) diff += craftImages.length;

                const isCenter = diff === 0;
                const isLeft = diff === -1;
                const isRight = diff === 1;

                let style: React.CSSProperties = {
                  opacity: 0,
                  zIndex: 0,
                  transform: "translateX(0) scale(0.5) rotateY(0deg)",
                  pointerEvents: "none" as const,
                  filter: "blur(0px) grayscale(0%)",
                };

                if (isCenter) {
                  style = {
                    zIndex: 10,
                    transform: "scale(0.85) rotateY(-15deg)",
                    opacity: 1,
                    pointerEvents: "auto" as const,
                    filter: "blur(0px) grayscale(0%)",
                  };
                } else if (isLeft) {
                  style = {
                    zIndex: 1,
                    filter: "blur(1px) grayscale(30%)",
                    transform: "translateX(-55%) scale(0.7) rotateY(25deg)",
                    opacity: 0.5,
                    pointerEvents: "none" as const,
                  };
                } else if (isRight) {
                  style = {
                    zIndex: 1,
                    filter: "blur(1px) grayscale(30%)",
                    transform: "translateX(55%) scale(0.7) rotateY(-25deg)",
                    opacity: 0.5,
                    pointerEvents: "none" as const,
                  };
                }

                return (
                  <div
                    key={idx}
                    className={`absolute w-[45%] md:w-[50%] aspect-[3/4] rounded-xl overflow-hidden shadow-lg transition-all duration-700 ease-in-out ${isCenter ? "border-2 border-violet-500/30 group/card cursor-default" : "border border-white/10"}`}
                    style={style}
                  >
                    <Image src={img.src} alt={img.label} fill className="object-cover transition-transform duration-700 group-hover/card:scale-110" />
                    <div className={`absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 via-black/40 to-transparent p-2 md:p-3 pt-6 md:pt-8 transition-opacity duration-700 ${isCenter ? "opacity-100" : "opacity-0"}`}>
                      <span className="text-xs md:text-sm font-bold text-white uppercase tracking-wider">{img.label}</span>
                    </div>
                    {isCenter && (
                      <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          <div className="hidden md:block p-3 md:p-3.5 pt-0 z-20 shrink-0 border-t border-(--card-border)/30 mt-auto">
            <p className="text-sm sm:text-base text-(--muted) leading-snug text-pretty hyphens-auto">
              <strong>Engineering intelligence</strong> is my path to <strong>innovation</strong>.
            </p>
          </div>
        </article>

        {/* Desktop Portrait Image (Center) */}
        <article className="hidden md:block aspect-square col-start-2 row-start-2 rounded-2xl border border-(--card-border) hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/10 transition-all duration-300 overflow-hidden relative group">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={currentImage}
                alt="Center"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 33vw"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </article>

        {/* Craft / Experience (Bottom Right Tall) */}
        <article
          className="col-span-1 row-span-2 md:col-start-1 md:row-start-2 bg-linear-to-br from-(--card) to-(--card-border) border border-(--card-border) backdrop-blur-sm rounded-2xl flex flex-col group hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/10 transition-all duration-200 overflow-hidden h-full w-full"
        >
          <div className="p-4 md:p-5 pb-0 flex flex-col gap-2 flex-1">
            <div>
              <h3 className="group cursor-default text-base font-bold text-(--foreground) mb-1"><RollText>Hi, I&apos;m Shubham.</RollText></h3>
              <div className="h-0.5 w-8 bg-violet-500/50 rounded-full"></div>
            </div>
            <div className="mt-2 text-sm sm:text-base text-(--muted) leading-relaxed flex-1 overflow-y-auto pr-1">
              <p>
                I&apos;m a recent Instrumentation and Control Engineering graduate with a minor in Computer Science, based in New Delhi. I build AI/ML systems — from deep learning face recognition to neural network PID controllers — alongside real-world industrial automation experience at JSW Steel. I bring the same precision to code that I learned from control systems: structured, reliable, and built to perform.
              </p>
            </div>
            
            <div className="mt-auto pt-4 pb-4">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-[10px] sm:text-xs font-medium text-white opacity-80 text-pretty leading-tight">
                  Open to collaboration & freelance
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* Location (Center Bottom) */}
        <article
          onMouseEnter={() => setActiveTile("location")}
          onMouseLeave={() => setActiveTile(null)}
          className="aspect-square col-span-1 row-span-1 md:col-start-2 md:row-start-3 bg-(--card) border border-(--card-border) backdrop-blur-sm rounded-2xl overflow-hidden relative group hover:border-violet-500/50 hover:shadow-lg hover:shadow-violet-500/10 transition-all duration-200 h-full w-full cursor-default"
        >
          <div className="absolute inset-0 z-0">
            <Image
              src="/assets/world map.jpg"
              alt="Map Background"
              fill
              className="object-cover grayscale opacity-50 mix-blend-luminosity scale-125 translate-y-4"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-(--card) via-(--card)/70 to-transparent"></div>
          </div>
          
          <motion.div 
            animate={{ left: ["0%", "100%"] }}
            transition={{ duration: 4, ease: "linear", repeat: Infinity, repeatDelay: 0.5 }}
            className="absolute top-0 bottom-0 w-[2px] bg-violet-400/70 shadow-[0_0_15px_rgba(167,139,250,0.6)] z-10"
          ></motion.div>
          
          <div className="absolute bottom-0 left-0 w-full p-3 z-20 flex flex-col justify-end">
            <span className="group cursor-default w-fit text-[22px] sm:text-[26px] md:text-[30px] font-bold font-sans text-white uppercase tracking-tighter leading-[0.95] mb-1 block text-balance md:whitespace-nowrap">
              <RollText>New Delhi,</RollText>
              <br className="md:hidden" />
              <RollText>India</RollText>
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="text-[12px] sm:text-[15px] font-mono text-white/50 opacity-80 leading-none tracking-tight">
                28.6139° N, 77.2090° E
              </span>
              <div className="flex items-center gap-1">
                <span className="text-violet-500 font-bold text-[15px] leading-none">-</span>
                <span className="text-[12px] sm:text-[15px] font-mono text-violet-400 opacity-90 uppercase tracking-tight leading-none">
                  GMT+5:30
                </span>
              </div>
            </div>
          </div>
        </article>

      </div>
    </section>
  );
}
