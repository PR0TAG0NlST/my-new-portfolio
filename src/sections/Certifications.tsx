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
  category: "hardware" | "ai-ml";
}

const certifications: CertItem[] = [
  {
    name: "PLC — Short Term Course (STC)",
    issuer: "College (5-day STC)",
    icon: Cpu,
    accentColor: "text-cyan-400",
    accentBg: "from-cyan-500/10 to-cyan-500/5 border-cyan-500/20",
    category: "hardware",
  },
  {
    name: "IoT — Short Term Course (STC)",
    issuer: "College (5-day STC)",
    icon: Cpu,
    accentColor: "text-teal-400",
    accentBg: "from-teal-500/10 to-teal-500/5 border-teal-500/20",
    category: "hardware",
  },
  {
    name: "AI, ML, DL using Python",
    issuer: "Intel Certification",
    icon: Brain,
    accentColor: "text-violet-400",
    accentBg: "from-violet-500/10 to-violet-500/5 border-violet-500/20",
    category: "ai-ml",
  },
  {
    name: "Prompt Engineering",
    issuer: "Amazon Web Services (AWS)",
    icon: Cloud,
    accentColor: "text-amber-400",
    accentBg: "from-amber-500/10 to-amber-500/5 border-amber-500/20",
    category: "ai-ml",
  },
  {
    name: "Building a ML Ready Organization",
    issuer: "Amazon Web Services (AWS)",
    icon: Cloud,
    accentColor: "text-amber-400",
    accentBg: "from-amber-500/10 to-amber-500/5 border-amber-500/20",
    category: "ai-ml",
  },
  {
    name: "Azure AI Essentials",
    issuer: "Microsoft & LinkedIn",
    icon: Shield,
    accentColor: "text-blue-400",
    accentBg: "from-blue-500/10 to-blue-500/5 border-blue-500/20",
    category: "ai-ml",
  },
  {
    name: "Software Engineering Simulation",
    issuer: "Accenture",
    icon: Code,
    accentColor: "text-purple-400",
    accentBg: "from-purple-500/10 to-purple-500/5 border-purple-500/20",
    category: "ai-ml",
  },
];

export function Certifications() {
  const hardwareCerts = certifications.filter((c) => c.category === "hardware");
  const aimlCerts = certifications.filter((c) => c.category === "ai-ml");

  return (
    <section
      id="certifications"
      className="relative overflow-x-clip pt-0 pb-28"
      style={{ scrollMarginTop: "100px" }}
    >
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

        <div className="mx-auto max-w-5xl space-y-8">
          {/* Hardware / Industrial Training */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-8 w-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
                <Cpu size={16} className="text-cyan-400" />
              </div>
              <h3 className="group cursor-default text-sm font-bold uppercase tracking-wider text-cyan-400">
                <RollText>Hardware & Industrial Training</RollText>
              </h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {hardwareCerts.map((cert, index) => {
                const Icon = cert.icon;
                return (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className={`rounded-xl border bg-linear-to-br ${cert.accentBg} p-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg group`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 shrink-0 h-9 w-9 rounded-lg bg-black/30 flex items-center justify-center`}>
                        <Icon size={18} className={cert.accentColor} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-(--foreground) leading-tight">{cert.name}</h4>
                        <p className="text-xs text-(--muted) mt-1">{cert.issuer}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* AI/ML & Software Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-8 w-8 rounded-lg bg-violet-500/10 border border-violet-500/30 flex items-center justify-center">
                <Brain size={16} className="text-violet-400" />
              </div>
              <h3 className="group cursor-default text-sm font-bold uppercase tracking-wider text-violet-400">
                <RollText>AI/ML & Software Certifications</RollText>
              </h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {aimlCerts.map((cert, index) => {
                const Icon = cert.icon;
                return (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className={`rounded-xl border bg-linear-to-br ${cert.accentBg} p-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg group`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 shrink-0 h-9 w-9 rounded-lg bg-black/30 flex items-center justify-center`}>
                        <Icon size={18} className={cert.accentColor} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-(--foreground) leading-tight">{cert.name}</h4>
                        <p className="text-xs text-(--muted) mt-1">{cert.issuer}</p>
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
