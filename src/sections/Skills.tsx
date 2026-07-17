"use client";

import { motion } from "framer-motion";
import { IconGlobe } from "@/components/IconGlobe";
import { DescrambleText } from "@/components/DescrambleText";
import { RollText } from "@/components/RollText";

export function Skills() {
  const skillGroups = [
    {
      title: "AI/ML & Data Science",
      summary: "Intelligent systems and deep learning pipelines.",
      items: ["TensorFlow / EfficientNetB0", "SVM / Neural Networks", "OpenCV / Computer Vision", "Gemini API Integration"],
      cardHover: "hover:border-violet-500/20 hover:bg-violet-500/5 hover:shadow-xl hover:shadow-violet-500/10",
      pillHover: "hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-300",
    },
    {
      title: "Programming",
      summary: "Core languages for software and systems.",
      items: ["Python", "C / C++", "JavaScript (ES6)", "HTML / CSS"],
      cardHover: "hover:border-violet-500/20 hover:bg-violet-500/5 hover:shadow-xl hover:shadow-violet-500/10",
      pillHover: "hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-300",
    },
    {
      title: "Backend & Databases",
      summary: "Server-side logic and data persistence.",
      items: ["Flask / REST APIs", "Firebase (Auth + Firestore)", "SQLAlchemy / SQLite", "MySQL / NoSQL"],
      cardHover: "hover:border-violet-500/20 hover:bg-violet-500/5 hover:shadow-xl hover:shadow-violet-500/10",
      pillHover: "hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-300",
    },
    {
      title: "Industrial & Hardware",
      summary: "Real-world automation and control systems.",
      items: ["PLC Programming", "SCADA Systems", "IoT & Sensors", "MATLAB / Simulink"],
      cardHover: "hover:border-violet-500/20 hover:bg-violet-500/5 hover:shadow-xl hover:shadow-violet-500/10",
      pillHover: "hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-300",
    },
    {
      title: "Frontend & Tools",
      summary: "UI frameworks and design tools.",
      items: ["Tailwind CSS / Bootstrap", "React / Next.js", "Jinja2 Templates", "SketchUp / CAD / Godot"],
      cardHover: "hover:border-violet-500/20 hover:bg-violet-500/5 hover:shadow-xl hover:shadow-violet-500/10",
      pillHover: "hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-300",
    },
  ];

  return (
    <section
      id="skills"
      className="relative overflow-x-clip pt-0 pb-28"
      style={{ scrollMarginTop: "100px" }}
    >
      <div className="section">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-(--accent) sm:text-base">
            <DescrambleText text="Tech stack" />
          </span>
          <h2 className="group cursor-default w-fit mx-auto mt-2 px-2 text-3xl font-bold tracking-tight text-pretty sm:text-5xl md:text-6xl">
            <RollText><DescrambleText text="Skills" /></RollText>{" "}
            <span className="text-gradient-shimmer"><DescrambleText text="Overview" /></span>
          </h2>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
          {skillGroups.slice(0, 3).map((group) => (
            <div
              key={group.title}
              className={`group rounded-2xl border border-(--card-border) bg-linear-to-br from-(--card) to-(--card-border) p-5 transition-all duration-300 ${group.cardHover}`}
            >
              <h3 className="cursor-default w-fit text-base font-semibold text-(--accent)">{group.title}</h3>
              <p className="cursor-default w-fit mt-1 text-xs text-(--muted)"><RollText>{group.summary}</RollText></p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className={`inline-flex items-center rounded-lg border border-(--card-border) bg-white/5 px-2.5 py-1 text-[11px] font-medium text-(--muted) transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${group.pillHover}`}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-4 grid max-w-5xl gap-4 md:grid-cols-2">
          {skillGroups.slice(3).map((group) => (
            <div
              key={group.title}
              className={`group rounded-2xl border border-(--card-border) bg-linear-to-br from-(--card) to-(--card-border) p-5 transition-all duration-300 ${group.cardHover}`}
            >
              <h3 className="cursor-default w-fit text-base font-semibold text-(--accent)">{group.title}</h3>
              <p className="cursor-default w-fit mt-1 text-xs text-(--muted)"><RollText>{group.summary}</RollText></p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className={`inline-flex items-center rounded-lg border border-(--card-border) bg-white/5 px-2.5 py-1 text-[11px] font-medium text-(--muted) transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${group.pillHover}`}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="relative w-full mt-10 md:mt-2">
          <div className="w-full h-[28rem] md:h-[32rem] relative flex items-center justify-center">
            <IconGlobe />
          </div>
        </div>
      </div>
    </section>
  );
}
