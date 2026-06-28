"use client";

import { useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

export function InteractiveBackground({ className }: { className?: string }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    }

    // Set initial position out of bounds so it doesn't show in the top left on load
    mouseX.set(-1000);
    mouseY.set(-1000);

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  const maskImage = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, black, transparent)`;

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden bg-[var(--background)]",
        className
      )}
    >
      {/* Dim base dots */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1.5px,transparent_1.5px)] [background-size:24px_24px]"></div>

      {/* Glowing spotlight dots following mouse */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.35)_1.5px,transparent_1.5px)] [background-size:24px_24px]"
        style={{
          WebkitMaskImage: maskImage,
          maskImage: maskImage,
        }}
      />
    </div>
  );
}
