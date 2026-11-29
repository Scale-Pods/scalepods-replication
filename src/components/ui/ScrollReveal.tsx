"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
  className?: string;
}

/**
 * ScrollReveal
 * GPU-composited scroll reveal using opacity and transform (no runtime CSS blur).
 */
export default function ScrollReveal({
  children,
  delay = 0,
  style,
  className,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 1.0", "center 0.7"],
  });

  const start = delay;
  const end = Math.min(1, delay + 0.9);

  const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);
  const y = useTransform(scrollYProgress, [start, end], [14, 0]);

  return (
    <motion.div
      ref={ref}
      data-framer-scroll-target
      style={{
        position: "relative",
        opacity,
        y,
        willChange: "opacity, transform",
        ...style,
      }}
      className={cn("relative", className)}
    >
      {children}
    </motion.div>
  );
}
