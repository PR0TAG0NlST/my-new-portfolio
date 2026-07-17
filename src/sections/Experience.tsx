"use client";

import { motion } from "framer-motion";
import { DescrambleText } from "@/components/DescrambleText";
import { RollText } from "@/components/RollText";
import { Briefcase, Award, Cpu, Brain } from "lucide-react";

interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
  icon: React.ElementType;
  accentColor: string;
  accentBg: string;
  hoverClasses: string;
  category: "ai" | "hardware" | "achievement" | "software";
}

const experiences: ExperienceItem[] = [
  {
    title: "AI Engineer Intern",
    company: "Amour",
    period: "Jan 2026 – May 2026",
    location: "New Delhi, India",
    bullets: [
      "Collected, organized, and cleaned sales, customer, and inventory data for analysis.",
      "Created reports and dashboards to track product performance and customer purchasing patterns.",
      "Supported ML model development for sales forecasting and product recommendations.",
      "Conducted market and fashion trend research to improve inventory planning.",
    ],
    tags: ["Python", "ML", "Data Analysis", "Dashboards"],
    icon: Brain,
    accentColor: "text-violet-400",
    accentBg: "bg-violet-500/10 border-violet-500/30",
    hoverClasses: "hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-1",
    category: "ai",
  },
  {
    title: "Electrical Department Intern",
    company: "JSW Steel",
    period: "Jul 2025 – Aug 2025",
    location: "Dolvi, Maharashtra",
    bullets: [
      "Completed one-month industrial training at a large-scale steel plant focused on electrical systems and plant operations.",
      "Gained hands-on exposure to power distribution, PLC-controlled machinery, and safety protocols.",
      "Observed and documented real-world applications of instrumentation and automation.",
      "Participated in troubleshooting sessions for power infrastructure maintenance.",
    ],
    tags: ["PLC", "SCADA", "Power Systems", "Automation"],
    icon: Cpu,
    accentColor: "text-violet-400",
    accentBg: "bg-violet-500/10 border-violet-500/30",
    hoverClasses: "hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-1",
    category: "hardware",
  },
  {
    title: "3rd Place — Techudyam 7.0",
    company: "IET India National Competition",
    period: "May 2025",
    location: "Bharati Vidyapeeth's College of Engineering, New Delhi",
    bullets: [
      "Designed and built an interactive pathfinding algorithm visualizer using JavaScript, HTML, and CSS.",
      "Demonstrated Dijkstra's, A*, and BFS algorithms through animated grid-based simulations.",
      "Secured 3rd place by delivering a live technical demo to a national jury panel.",
    ],
    tags: ["JavaScript", "Algorithms", "Visualization", "Competition"],
    icon: Award,
    accentColor: "text-violet-400",
    accentBg: "bg-violet-500/10 border-violet-500/30",
    hoverClasses: "hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-1",
    category: "achievement",
  },
  {
    title: "Software Engineering Intern",
    company: "Accenture",
    period: "Mar 2025",
    location: "Virtual",
    bullets: [
      "Completed project simulations covering system design, development, and client communication.",
      "Practiced Agile-based software engineering through interactive tasks and business scenarios.",
      "Gained hands-on experience in SDLC concepts, use-case writing, and backend logic structuring.",
    ],
    tags: ["Agile", "SDLC", "System Design", "Backend"],
    icon: Briefcase,
    accentColor: "text-violet-400",
    accentBg: "bg-violet-500/10 border-violet-500/30",
    hoverClasses: "hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-500/40 hover:-translate-y-1",
    category: "software",
  },
];

export function Experience() {
  return (
    <section
      id="internships"
      className="relative overflow-x-clip pt-0 pb-32"
      style={{ scrollMarginTop: "120px" }}
    >
      <div className="absolute inset-0 -z-10 overflow-x-clip">
        <motion.div
          className="absolute top-1/3 -right-1/4 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 -left-1/4 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl"
          animate={{ scale: [1.15, 1, 1.15], opacity: [0.4, 0.2, 0.4] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 5 }}
        />
      </div>

      <div className="section">
        <div className="mb-16 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-(--accent) sm:text-base">
            <DescrambleText text="Career journey" />
          </span>
          <h2 className="group cursor-default w-fit mx-auto mt-2 px-2 text-3xl font-bold tracking-tight text-pretty sm:text-5xl md:text-6xl">
            <RollText><DescrambleText text="Internships" /></RollText>{" "}
            <span className="text-gradient-shimmer"><DescrambleText text="& Experience" /></span>
          </h2>
        </div>

        <div className="mx-auto max-w-3xl">
          {/* Timeline line */}
          <div className="relative">
            {/* Vertical connector line */}
            <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-violet-500/40 via-(--card-border) to-transparent hidden md:block" />

            <div className="flex flex-col gap-6">
              {experiences.map((exp, index) => {
                const Icon = exp.icon;
                return (
                  <motion.div
                    key={exp.company + exp.title}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative group"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-0 top-5 z-10 hidden md:flex">
                      <div className={`h-10 w-10 rounded-full ${exp.accentBg} border flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
                        <Icon size={18} className={exp.accentColor} />
                      </div>
                    </div>

                    {/* Card */}
                    <div className={`md:ml-16 rounded-2xl border border-(--card-border) bg-linear-to-br from-(--card) to-(--card-border) p-5 sm:p-6 transition-all duration-300 hover:shadow-lg ${exp.hoverClasses}`}>
                      {/* Mobile icon */}
                      <div className="md:hidden mb-3">
                        <div className={`inline-flex h-9 w-9 rounded-full ${exp.accentBg} border items-center justify-center`}>
                          <Icon size={16} className={exp.accentColor} />
                        </div>
                      </div>

                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-3 mb-3">
                        <div>
                          <h3 className="text-base sm:text-lg font-bold text-(--foreground) leading-tight">
                            {exp.title}
                          </h3>
                          <p className="text-sm font-medium text-(--accent) mt-0.5">{exp.company}</p>
                        </div>
                        <div className="flex flex-col items-start sm:items-end shrink-0">
                          <span className="text-xs font-mono text-(--muted) whitespace-nowrap">{exp.period}</span>
                          <span className="text-[10px] text-(--muted) opacity-70">{exp.location}</span>
                        </div>
                      </div>

                      {/* Bullets */}
                      <ul className="space-y-1.5 text-sm text-(--muted) leading-relaxed mb-4">
                        {exp.bullets.map((bullet, i) => (
                          <li key={i} className="flex gap-2">
                            <span className={`mt-1.5 h-1.5 w-1.5 rounded-full ${exp.accentColor.replace('text-', 'bg-')} shrink-0 opacity-60`} />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${exp.accentBg} ${exp.accentColor}`}
                          >
                            {tag}
                          </span>
                        ))}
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
