import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CursorFollower() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHoveringInteractable, setIsHoveringInteractable] = useState(false);

  // Motion values for the mouse position
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring config for the inner dot (now the slower, heavier trailing one)
  const springConfigDot = { damping: 25, stiffness: 80, mass: 1.2 };
  const dotX = useSpring(cursorX, springConfigDot);
  const dotY = useSpring(cursorY, springConfigDot);

  // Spring config for the outer circle (now the faster tracking one)
  const springConfigCircle = { damping: 30, stiffness: 200, mass: 0.8 };
  const circleX = useSpring(cursorX, springConfigCircle);
  const circleY = useSpring(cursorY, springConfigCircle);

  useEffect(() => {
    // Only enable on devices with a precise pointer (mouse)
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const moveCursor = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOut = () => setIsVisible(false);
    const handleMouseOver = () => setIsVisible(true);
    
    const handleInteractableHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if we are hovering over an interactable element
      const isInteractable = target.closest("a, button, input, select, textarea, [role='button'], .group, iframe");
      setIsHoveringInteractable(!!isInteractable);
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseOut);
    document.addEventListener("mouseenter", handleMouseOver);
    document.addEventListener("mouseover", handleInteractableHover);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseOut);
      document.removeEventListener("mouseenter", handleMouseOver);
      document.removeEventListener("mouseover", handleInteractableHover);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Circle (trails) */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-8 w-8 rounded-full border border-(--accent)"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ 
          opacity: isHoveringInteractable ? 0 : 1, 
          scale: isHoveringInteractable ? 0.3 : 1 
        }}
        transition={{ duration: 0.2 }}
        style={{
          x: circleX,
          y: circleY,
          marginLeft: "-16px",
          marginTop: "-16px",
        }}
      />
      {/* Inner Dot (fast) */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-(--accent)"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ 
          opacity: isHoveringInteractable ? 0 : 1, 
          scale: isHoveringInteractable ? 0.3 : 1 
        }}
        transition={{ duration: 0.2 }}
        style={{
          x: dotX,
          y: dotY,
          marginLeft: "-4px",
          marginTop: "-4px",
        }}
      />
    </>
  );
}
