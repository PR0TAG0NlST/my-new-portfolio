"use client";

import { motion } from "framer-motion";
import { DescrambleText } from "@/components/DescrambleText";
import { RollText } from "@/components/RollText";
import { Award, Cpu, Brain, Cloud, Shield, Code } from "lucide-react";

interface CertItem {
  name: string;
  issuer: string;
  icon: React.ElementType;
  accentColor: string;
  accentBg: string;
  hoverClasses: string;
  category: "hardware" | "ai-ml";
}

const certifications: CertItem[] = [
  {
    name: "PLC — Short Term Course (STC)",
    issuer: "College (5-day STC)",
    icon: Cpu,
    accentColor: "text-violet-400",
    accentBg: "bg-violet-500/10 border-violet-500/30",
    hoverClasses: "hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-1",
    category: "hardware",
  },
  {
    name: "IoT — Short Term Course (STC)",
    issuer: "College (5-day STC)",
    icon: Cpu,
    accentColor: "text-violet-400",
    accentBg: "bg-violet-500/10 border-violet-500/30",
    hoverClasses: "hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-1",
    category: "hardware",
  },
  {
    name: "AI, ML, DL using Python",
    issuer: "Intel Certification",
    icon: Brain,
    accentColor: "text-violet-400",
    accentBg: "bg-violet-500/10 border-violet-500/30",
    hoverClasses: "hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-1",
    category: "ai-ml",
  },
  {
    name: "Prompt Engineering",
    issuer: "Amazon Web Services (AWS)",
    icon: Cloud,
    accentColor: "text-violet-400",
    accentBg: "bg-violet-500/10 border-violet-500/30",
    hoverClasses: "hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-1",
    category: "ai-ml",
  },
  {
    name: "Building a ML Ready Organization",
    issuer: "Amazon Web Services (AWS)",
    icon: Cloud,
    accentColor: "text-violet-400",
    accentBg: "bg-violet-500/10 border-violet-500/30",
    hoverClasses: "hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-1",
    category: "ai-ml",
  },
  {
    name: "Azure AI Essentials",
    issuer: "Microsoft & LinkedIn",
    icon: Shield,
    accentColor: "text-violet-400",
    accentBg: "bg-violet-500/10 border-violet-500/30",
    hoverClasses: "hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-1",
    category: "ai-ml",
  },
  {
    name: "Software Engineering Simulation",
    issuer: "Accenture",
    icon: Code,
    accentColor: "text-violet-400",
    accentBg: "bg-violet-500/10 border-violet-500/30",
    hoverClasses: "hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-1",
    category: "ai-ml",
  },
];

export function Certifications() {
  return (
    <section
      id="certifications"
      className="relative overflow-x-clip pt-0 pb-28"
      style={{ scrollMarginTop: "100px" }}
    >
      <div className="absolute inset-0 -z-10 overflow-x-clip">
        <motion.div
          className="absolute top-1/4 -left-1/4 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-0 bottom-1/4 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.2, 0.4] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
      </div>

      <div className="section">
        <div className="mb-14 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-(--accent) sm:text-base">
            <DescrambleText text="Credentials" />
          </span>
          <h2 className="group cursor-default w-fit mx-auto mt-2 px-2 text-3xl font-bold tracking-tight text-pretty sm:text-5xl md:text-6xl">
            <RollText><DescrambleText text="Certifications" /></RollText>{" "}
            <span className="text-gradient-shimmer"><DescrambleText text="& Training" /></span>
          </h2>
        </div>

        <div className="mx-auto max-w-3xl">
          {/* Timeline line */}
          <div className="relative">
            {/* Vertical connector line */}
            <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-(--card-border) to-transparent hidden md:block" />

            <div className="flex flex-col gap-6">
              {certifications.map((cert, index) => {
                const Icon = cert.icon;
                return (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative group"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 z-10 hidden md:flex">
                      <div className={`h-10 w-10 rounded-full ${cert.accentBg} border flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
                        <Icon size={18} className={cert.accentColor} />
                      </div>
                    </div>

                    {/* Card */}
                    <div className={`md:ml-16 rounded-2xl border border-(--card-border) bg-linear-to-br from-(--card) to-(--card-border) p-5 transition-all duration-300 hover:shadow-lg ${cert.hoverClasses}`}>
                      <div className="flex items-center gap-4">
                        {/* Mobile icon */}
                        <div className="md:hidden">
                          <div className={`inline-flex h-10 w-10 rounded-full ${cert.accentBg} border items-center justify-center`}>
                            <Icon size={18} className={cert.accentColor} />
                          </div>
                        </div>

                        {/* Content */}
                        <div>
                          <h3 className="text-base font-bold text-(--foreground) leading-tight">
                            {cert.name}
                          </h3>
                          <p className="text-sm font-medium text-(--muted) mt-1">{cert.issuer}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
