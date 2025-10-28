"use client";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import React, { useEffect, useState } from "react";

export const Meteors = ({
  number = 100,
  className,
  fullScreen = true,
}: {
  number?: number;
  className?: string;
  fullScreen?: boolean;
}) => {
  const [positions, setPositions] = useState<{ left: number; delay: number; duration: number }[]>([]);

  useEffect(() => {
    const width = fullScreen ? window.innerWidth : document.body.clientWidth;

    const pos = Array.from({ length: number }).map(() => ({
      left: Math.random() * width,
      delay: Math.random() * 20, // subtle, not long delay
      duration: Math.random() * 15, // between 4s–7s
    }));

    setPositions(pos);
  }, [number, fullScreen]);

  if (!positions.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.7 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        fullScreen && "fixed top-0 left-0 w-screen h-screen",
        className
      )}
    >
      {positions.map((pos, idx) => (
        <span
          key={`meteor-${idx}`}
          className={cn(
            "absolute h-0.5 w-0.5 rotate-[45deg] rounded-full bg-slate-200 shadow-[0_0_0_1px_#ffffff10]",
            "before:absolute before:top-1/2 before:h-[1px] before:w-[60px] before:-translate-y-1/2 before:bg-gradient-to-r before:from-[#94a3b8] before:to-transparent before:content-['']",
            "animate-[var(--animate-meteor-effect)]"
          )}
          style={{
            top: "-60px",
            left: pos.left + "px",
            animationDelay: `${pos.delay}s`,
            ["--meteor-duration" as string]: `${pos.duration}s`,
          }}
        />
      ))}
    </motion.div>
  );
};
