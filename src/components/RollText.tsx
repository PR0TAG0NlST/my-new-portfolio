import { ReactNode } from "react";

export function RollText({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-flex overflow-hidden">
      <span className="transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-[120%]">
        {children}
      </span>
      <span className="absolute left-0 top-0 translate-y-[120%] text-(--accent) transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
        {children}
      </span>
    </span>
  );
}
