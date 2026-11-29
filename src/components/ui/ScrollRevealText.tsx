"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface Word {
  text: string;
  italic?: boolean;
  accentColor?: string;
  newLine?: boolean;
}

interface ScrollRevealTextProps {
  words?: Word[];
  text?: string;
  className?: string;
  fontFamily?: string;
  fontSize?: string;
  color?: string;
  italicFontFamily?: string;
  lineHeight?: number | string;
}

/**
 * ScrollRevealParagraph
 * Reveals text smoothly with GPU-only opacity transforms (avoids per-word CSS blur paint storms).
 */
export const ScrollRevealParagraph = ({
  text,
  words,
  className,
  fontFamily,
  fontSize,
  color,
  italicFontFamily,
  lineHeight,
}: ScrollRevealTextProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.92", "end 0.6"],
  });

  const items: Word[] = words || (text ? text.split(" ").map((w) => ({ text: w })) : []);

  return (
    <div
      ref={containerRef}
      data-framer-scroll-target
      className={cn("relative flex flex-wrap gap-x-1.5", className)}
      style={{
        position: "relative",
        fontFamily,
        fontSize,
        color,
        lineHeight,
      }}
    >
      {items.map((word, i) => {
        const start = (i / items.length) * 0.8;
        const end = Math.min(1, start + 0.25);
        return (
          <WordSpan
            key={i}
            word={word}
            scrollYProgress={scrollYProgress}
            start={start}
            end={end}
            italicFontFamily={italicFontFamily}
          />
        );
      })}
    </div>
  );
};

function WordSpan({
  word,
  scrollYProgress,
  start,
  end,
  italicFontFamily,
}: {
  word: Word;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  start: number;
  end: number;
  italicFontFamily?: string;
}) {
  const opacity = useTransform(scrollYProgress, [start, end], [0.55, 1]);

  return (
    <>
      {word.newLine && <div className="w-full h-0" />}
      <motion.span
        style={{
          opacity,
          fontFamily: word.italic ? italicFontFamily : undefined,
          fontStyle: word.italic ? "italic" : undefined,
          color: word.accentColor || undefined,
        }}
        className="inline-block"
      >
        {word.text}
      </motion.span>
    </>
  );
}

export default ScrollRevealParagraph;
