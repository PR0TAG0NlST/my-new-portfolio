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
      accent: "border-violet-500/30",
    },
    {
      title: "Programming",
      summary: "Core languages for software and systems.",
      items: ["Python", "C / C++", "JavaScript (ES6)", "HTML / CSS"],
      accent: "border-blue-500/30",
    },
    {
      title: "Backend & Databases",
      summary: "Server-side logic and data persistence.",
      items: ["Flask / REST APIs", "Firebase (Auth + Firestore)", "SQLAlchemy / SQLite", "MySQL / NoSQL"],
      accent: "border-emerald-500/30",
    },
    {
      title: "Industrial & Hardware",
      summary: "Real-world automation and control systems.",
      items: ["PLC Programming", "SCADA Systems", "IoT & Sensors", "MATLAB / Simulink"],
      accent: "border-cyan-500/30",
    },
    {
      title: "Frontend & Tools",
      summary: "UI frameworks and design tools.",
      items: ["Tailwind CSS / Bootstrap", "React / Next.js", "Jinja2 Templates", "SketchUp / CAD / Godot"],
      accent: "border-pink-500/30",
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
              className={`rounded-2xl border border-(--card-border) bg-linear-to-br from-(--card) to-(--card-border) p-5 transition-all duration-300 hover:${group.accent} hover:shadow-lg hover:shadow-violet-500/5`}
            >
              <h3 className="group cursor-default w-fit text-base font-semibold"><RollText>{group.title}</RollText></h3>
              <p className="group cursor-default w-fit mt-1 text-xs text-(--muted)"><RollText>{group.summary}</RollText></p>
              <ul className="mt-3 space-y-2 text-sm text-(--muted)">
                {group.items.map((item) => (
                  <li key={item} className="group cursor-default w-fit"><RollText>- {item}</RollText></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-4 grid max-w-5xl gap-4 md:grid-cols-2">
          {skillGroups.slice(3).map((group) => (
            <div
              key={group.title}
              className={`rounded-2xl border border-(--card-border) bg-linear-to-br from-(--card) to-(--card-border) p-5 transition-all duration-300 hover:${group.accent} hover:shadow-lg hover:shadow-violet-500/5`}
            >
              <h3 className="group cursor-default w-fit text-base font-semibold"><RollText>{group.title}</RollText></h3>
              <p className="group cursor-default w-fit mt-1 text-xs text-(--muted)"><RollText>{group.summary}</RollText></p>
              <ul className="mt-3 space-y-2 text-sm text-(--muted)">
                {group.items.map((item) => (
                  <li key={item} className="group cursor-default w-fit"><RollText>- {item}</RollText></li>
                ))}
              </ul>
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
