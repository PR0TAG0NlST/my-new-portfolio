"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  SiPython,
  SiC,
  SiCplusplus,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiFlask,
  SiFirebase,
  SiSqlalchemy,
  SiTensorflow,
  SiOpencv,
  SiSqlite,
  SiMysql,
  SiTailwindcss,
  SiBootstrap,
  SiJinja,
  SiGodotengine,
  SiGooglegemini,
  SiOverleaf,
  SiSketchup,
  SiArduino,
} from "react-icons/si";

interface SkillIcon {
  name: string;
  icon: React.ComponentType<{ size?: number; color?: string }>;
  color: string;
}

const skills: SkillIcon[] = [
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "C", icon: SiC, color: "#A8B9CC" },
  { name: "C++", icon: SiCplusplus, color: "#00599C" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "HTML", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS", icon: SiCss, color: "#1572B6" },
  { name: "Flask", icon: SiFlask, color: "#ffffff" },
  { name: "Firebase", icon: SiFirebase, color: "#DD2C00" },
  { name: "SQLAlchemy", icon: SiSqlalchemy, color: "#D71F00" },
  { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
  { name: "OpenCV", icon: SiOpencv, color: "#5C3EE8" },
  { name: "Gemini API", icon: SiGooglegemini, color: "#8E75B2" },
  { name: "SQLite", icon: SiSqlite, color: "#003B57" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
  { name: "Jinja", icon: SiJinja, color: "#B41717" },
  { name: "Godot", icon: SiGodotengine, color: "#478CBF" },
  { name: "Overleaf", icon: SiOverleaf, color: "#47A141" },
  { name: "SketchUp", icon: SiSketchup, color: "#005F9E" },
  { name: "IoT/Hardware", icon: SiArduino, color: "#00979D" },
];

// Distribute N points on a sphere using the Fibonacci/golden spiral method
function fibonacciSphere(n: number): { x: number; y: number; z: number }[] {
  const points: { x: number; y: number; z: number }[] = [];
  const goldenRatio = (1 + Math.sqrt(5)) / 2;
  for (let i = 0; i < n; i++) {
    const theta = Math.acos(1 - (2 * (i + 0.5)) / n);
    const phi = (2 * Math.PI * i) / goldenRatio;
    points.push({
      x: Math.sin(theta) * Math.cos(phi),
      y: Math.sin(theta) * Math.sin(phi),
      z: Math.cos(theta),
    });
  }
  return points;
}

// Generate the 3D lines for a UV sphere geometry (like THREE.SphereGeometry)
function generateSphereLines() {
  const widthSegments = 16;
  const heightSegments = 16;
  const lines: { x: number; y: number; z: number }[][] = [];

  // Latitudes
  for (let i = 1; i < heightSegments; i++) {
    const phi = (i / heightSegments) * Math.PI;
    const line: { x: number; y: number; z: number }[] = [];
    for (let j = 0; j <= widthSegments; j++) {
      const theta = (j / widthSegments) * 2 * Math.PI;
      line.push({
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.cos(phi),
        z: Math.sin(phi) * Math.sin(theta),
      });
    }
    lines.push(line);
  }

  // Longitudes
  for (let j = 0; j < widthSegments; j++) {
    const theta = (j / widthSegments) * 2 * Math.PI;
    const line: { x: number; y: number; z: number }[] = [];
    for (let i = 0; i <= heightSegments; i++) {
      const phi = (i / heightSegments) * Math.PI;
      line.push({
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.cos(phi),
        z: Math.sin(phi) * Math.sin(theta),
      });
    }
    lines.push(line);
  }
  return lines;
}

export function IconGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const anglesRef = useRef({ x: 0, y: 0 });
  const speedRef = useRef({ x: 0.002, y: 0.003 });
  const targetSpeedRef = useRef({ x: 0.002, y: 0.003 });
  const isDraggingRef = useRef(false);
  const lastMouseRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);
  const [positions, setPositions] = useState<{ x: number; y: number; z: number; scale: number }[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const basePoints = useRef(fibonacciSphere(skills.length)).current;
  const baseLines = useRef(generateSphereLines()).current;
  const radius = 220;

  const updatePositions = useCallback(() => {
    const ax = anglesRef.current.x;
    const ay = anglesRef.current.y;
    const cosX = Math.cos(ax);
    const sinX = Math.sin(ax);
    const cosY = Math.cos(ay);
    const sinY = Math.sin(ay);

    // 1. Update Icon Positions
    const newPositions = basePoints.map((p) => {
      // Rotate around Y axis
      let x1 = p.x * cosY - p.z * sinY;
      let z1 = p.x * sinY + p.z * cosY;
      let y1 = p.y;
      // Rotate around X axis
      let y2 = y1 * cosX - z1 * sinX;
      let z2 = y1 * sinX + z1 * cosX;

      const scale = (z2 + 1.5) / 2.5; // Map z from [-1,1] to [0.2, 1.0]
      return {
        x: x1 * radius,
        y: y2 * radius,
        z: z2,
        scale: Math.max(0.3, Math.min(1, scale)),
      };
    });
    setPositions(newPositions);

    // 2. Draw 3D Wireframe to Canvas
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;

        baseLines.forEach((line) => {
          for (let i = 0; i < line.length - 1; i++) {
            const p1 = line[i];
            const p2 = line[i + 1];

            // Rotate p1
            let x1_1 = p1.x * cosY - p1.z * sinY;
            let z1_1 = p1.x * sinY + p1.z * cosY;
            let y1_1 = p1.y;
            let y2_1 = y1_1 * cosX - z1_1 * sinX;
            let z2_1 = y1_1 * sinX + z1_1 * cosX;

            // Rotate p2
            let x1_2 = p2.x * cosY - p2.z * sinY;
            let z1_2 = p2.x * sinY + p2.z * cosY;
            let y1_2 = p2.y;
            let y2_2 = y1_2 * cosX - z1_2 * sinX;
            let z2_2 = y1_2 * sinX + z1_2 * cosX;

            const zAvg = (z2_1 + z2_2) / 2; // -1 to 1

            // Opacity mapping: -1 (back of sphere) -> faint, +1 (front) -> opaque
            const opacity = 0.02 + ((zAvg + 1) / 2) * 0.2;

            ctx.beginPath();
            ctx.moveTo(cx + x1_1 * radius, cy + y2_1 * radius);
            ctx.lineTo(cx + x1_2 * radius, cy + y2_2 * radius);
            ctx.strokeStyle = `rgba(139, 92, 246, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      }
    }
  }, [basePoints, baseLines, radius]);

  useEffect(() => {
    const animate = () => {
      speedRef.current.x += (targetSpeedRef.current.x - speedRef.current.x) * 0.05;
      speedRef.current.y += (targetSpeedRef.current.y - speedRef.current.y) * 0.05;

      if (!isDraggingRef.current) {
        anglesRef.current.x += speedRef.current.x;
        anglesRef.current.y += speedRef.current.y;
      }
      updatePositions();
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [updatePositions]);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (isDraggingRef.current) {
      const dx = e.clientX - lastMouseRef.current.x;
      const dy = e.clientY - lastMouseRef.current.y;
      anglesRef.current.y += dx * 0.005;
      anglesRef.current.x += dy * 0.005;
      lastMouseRef.current = { x: e.clientX, y: e.clientY };
      return;
    }

    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const normalizedX = (e.clientX - centerX) / (rect.width / 2);
      const normalizedY = (e.clientY - centerY) / (rect.height / 2);
      
      targetSpeedRef.current = {
        x: normalizedY * 0.015,
        y: normalizedX * 0.015,
      };
    }
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handlePointerLeave = () => {
    isDraggingRef.current = false;
    targetSpeedRef.current = { x: 0.002, y: 0.003 };
  };

  return (
    <div
      ref={containerRef}
      className="relative flex h-full w-full items-center justify-center select-none"
      style={{ touchAction: "none" }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
    >
      <canvas
        ref={canvasRef}
        className="absolute pointer-events-none"
        width={radius * 2 + 60}
        height={radius * 2 + 60}
      />

      {/* Icons */}
      {positions.map((pos, i) => {
        const skill = skills[i];
        const Icon = skill.icon;
        const isHovered = hoveredIndex === i;
        const opacity = pos.scale;
        const zIndex = Math.round(pos.z * 100) + 100;

        return (
          <div
            key={skill.name}
            className="absolute flex flex-col items-center gap-1 transition-none"
            style={{
              transform: `translate(${pos.x}px, ${pos.y}px) scale(${pos.scale})`,
              zIndex,
              opacity,
              willChange: "transform",
            }}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Icon */}
            <div
              className="flex items-center justify-center transition-all duration-200"
              style={{
                filter: isHovered
                  ? `drop-shadow(0 0 8px ${skill.color}) drop-shadow(0 0 20px ${skill.color})`
                  : "none",
              }}
            >
              <Icon
                size={32}
                color={isHovered ? skill.color : "rgba(255,255,255,0.5)"}
              />
            </div>

            {/* Name pill — always present but hidden until hover */}
            <div
              className="whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider transition-all duration-200"
              style={{
                backgroundColor: isHovered ? skill.color : "transparent",
                color: isHovered
                  ? (skill.color === "#ffffff" || skill.color === "#F7DF1E" ? "#000" : "#fff")
                  : "transparent",
                opacity: isHovered ? 1 : 0,
                transform: isHovered ? "translateY(0)" : "translateY(-4px)",
                boxShadow: isHovered ? `0 0 16px ${skill.color}66` : "none",
              }}
            >
              {skill.name}
            </div>
          </div>
        );
      })}
    </div>
  );
}
