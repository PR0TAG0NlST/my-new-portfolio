"use client";

import React, { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface DescrambleTextProps {
  text: string;
  as?: React.ElementType;
  className?: string;
  fontClassName?: string;
}

export function DescrambleText({
  text,
  as: Component = "span",
  className = "",
  fontClassName = "",
}: DescrambleTextProps) {
  const [displayText, setDisplayText] = useState("");
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  useEffect(() => {
    if (!isInView) return;

    const codeletters = "&#*+%?£@§$";
    let currentLength = 0;
    let fadeBuffer: { c: number; l: string }[] | null = null;
    let timeoutId: NodeJS.Timeout;

    const animateIn = () => {
      if (currentLength < text.length) {
        currentLength += 2;
        if (currentLength > text.length) {
          currentLength = text.length;
        }

        let randomText = "";
        while (randomText.length < currentLength) {
          randomText += codeletters.charAt(Math.floor(Math.random() * codeletters.length));
        }

        setDisplayText(randomText);
        timeoutId = setTimeout(animateIn, 20);
      } else {
        timeoutId = setTimeout(animateFadeBuffer, 20);
      }
    };

    const animateFadeBuffer = () => {
      if (fadeBuffer === null) {
        fadeBuffer = [];
        for (let i = 0; i < text.length; i++) {
          // Reverted to original snappy random resolution
          fadeBuffer.push({ c: Math.floor(Math.random() * 12) + 1, l: text.charAt(i) });
        }
      }

      let doCycles = false;
      let message = "";

      for (let i = 0; i < fadeBuffer.length; i++) {
        const fader = fadeBuffer[i];
        if (fader.c > 0) {
          doCycles = true;
          fader.c--;
          message += codeletters.charAt(Math.floor(Math.random() * codeletters.length));
        } else {
          message += fader.l;
        }
      }

      setDisplayText(message);

      if (doCycles) {
        timeoutId = setTimeout(animateFadeBuffer, 50);
      }
    };

    timeoutId = setTimeout(animateIn, 100);

    return () => clearTimeout(timeoutId);
  }, [isInView, text]);

  return (
    <Component ref={ref} className={cn("whitespace-nowrap", fontClassName, className)}>
      {displayText || "\u200B"}
    </Component>
  );
}
