"use client";
import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "motion/react";
import { EASE_OUT } from "@/lib/motion";

/** Counts up from 0 the first time it scrolls into view. Screen readers get the final value straight away. */
export default function Counter({ to, suffix = "", pad = 2 }: { to: number; suffix?: string; pad?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const value = useMotionValue(0);
  const text = useTransform(value, (v) => String(Math.round(v)).padStart(pad, "0"));

  useEffect(() => {
    if (!inView) return;
    const c = animate(value, to, { duration: 1.8, ease: EASE_OUT });
    return () => c.stop();
  }, [inView, to, value]);

  return (
    <span ref={ref}>
      <span className="sr-only">
        {to}
        {suffix}
      </span>
      <span aria-hidden="true">
        <motion.span>{text}</motion.span>
        {suffix && <span className="text-accent">{suffix}</span>}
      </span>
    </span>
  );
}
