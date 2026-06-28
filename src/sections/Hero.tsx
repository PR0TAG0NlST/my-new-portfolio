import { ArrowRight } from "lucide-react";
import { DescrambleText } from "@/components/DescrambleText";
import { RollText } from "@/components/RollText";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-x-clip pb-32 pt-24 sm:pt-32 lg:min-h-[112vh]"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-28 -left-20 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute right-0 bottom-6 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
      </div>

      <div className="section w-full">
        <div className="grid w-full items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.25em] text-violet-500 font-semibold sm:text-sm">
            <DescrambleText text="Shubham Jha" />
          </p>
          <h1 className="group cursor-default w-fit max-w-3xl text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            <RollText><DescrambleText text="Smart systems." /></RollText>
            <br />
            <span className="text-gradient-shimmer">
              <DescrambleText text="Engineered solutions." />
            </span>
          </h1>
          <p className="max-w-2xl text-base text-(--muted) sm:text-lg">
            I am an Instrumentation & Control Engineer based in New Delhi. I recently graduated with a B.Tech in ICE (minor in CS). I build intelligent systems — from industrial automation solutions to deep learning models and AI-powered apps.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group rounded-full bg-(--accent) border border-(--accent) px-5 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#0a0a0f] hover:text-(--accent)"
            >
              <RollText>Explore projects</RollText>
            </a>
            <a
              href="#internships"
              className="group rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5"
            >
              <RollText>View internships</RollText>
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-(--card-border) bg-linear-to-br from-(--card) to-(--card-border) p-6">
          <div className="mb-5 flex items-center justify-between">
            <span className="group cursor-default text-xs uppercase tracking-[0.2em] text-(--muted)">
              <RollText><DescrambleText text="Core Skills" /></RollText>
            </span>
            <span className="group cursor-default rounded-full border border-white/15 px-2 py-0.5 text-[10px] text-(--muted)">
              <RollText><DescrambleText text="expertise" /></RollText>
            </span>
          </div>
          <ul className="space-y-2 text-sm text-(--muted)">
            <li className="group cursor-default w-fit"><RollText><DescrambleText text="- AI/ML & Deep Learning (TensorFlow, OpenCV)" /></RollText></li>
            <li className="group cursor-default w-fit"><RollText><DescrambleText text="- Industrial Automation (PLC, SCADA, IoT)" /></RollText></li>
            <li className="group cursor-default w-fit"><RollText><DescrambleText text="- Full-Stack Development (Flask, Firebase, React)" /></RollText></li>
            <li className="group cursor-default w-fit"><RollText><DescrambleText text="- Control Systems & Instrumentation" /></RollText></li>
          </ul>
          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
            <div className="group cursor-default flex flex-col items-center justify-center w-fit mx-auto">
              <p className="text-base font-bold text-(--foreground) leading-tight"><RollText>AI/ML</RollText></p>
              <p className="mt-1 text-[9px] uppercase tracking-wider text-(--muted) sm:text-[10px]"><RollText>Projects</RollText></p>
            </div>
            <div className="group cursor-default flex flex-col items-center justify-center w-fit mx-auto">
              <p className="text-base font-bold text-(--foreground) leading-tight"><RollText>3+ Years</RollText></p>
              <p className="mt-1 text-[9px] uppercase tracking-wider text-(--muted) sm:text-[10px]"><RollText>Learning &</RollText><br className="sm:hidden" /> <RollText>Building</RollText></p>
            </div>
            <div className="group cursor-default flex flex-col items-center justify-center w-fit mx-auto">
              <p className="text-base font-bold text-(--foreground) leading-tight"><RollText>Industrial</RollText></p>
              <p className="mt-1 text-[9px] uppercase tracking-wider text-(--muted) sm:text-[10px]"><RollText>Training</RollText></p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
