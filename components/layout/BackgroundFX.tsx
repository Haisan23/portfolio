"use client";
import { useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";

/** Fixed ambient layer: faint grid, soft green glows, film grain and a cursor spotlight that lights the grid. */
export default function BackgroundFX() {
  const x = useMotionValue(-800);
  const y = useMotionValue(-800);
  const sx = useSpring(x, { stiffness: 90, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 90, damping: 22, mass: 0.6 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  const mask = useMotionTemplate`radial-gradient(260px circle at ${sx}px ${sy}px, black, transparent 72%)`;
  const glow = useMotionTemplate`radial-gradient(600px circle at ${sx}px ${sy}px, rgba(0,252,196,0.05), transparent 60%)`;

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_0%,black_10%,transparent_75%)]" />
        <motion.div className="bg-grid-accent absolute inset-0 opacity-70" style={{ maskImage: mask, WebkitMaskImage: mask }} />
        <motion.div className="absolute inset-0" style={{ background: glow }} />
        <div className="absolute -left-[20%] -top-[30%] h-[70vh] w-[70vh] rounded-full bg-accent/[0.06] blur-[120px]" />
        <div className="absolute -bottom-[30%] -right-[15%] h-[75vh] w-[75vh] rounded-full bg-accent/[0.045] blur-[130px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(10,10,10,.8)_100%)]" />
      </div>
      <div aria-hidden="true" className="grain" />
    </>
  );
}
