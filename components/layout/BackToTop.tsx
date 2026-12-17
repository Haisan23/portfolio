"use client";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUp } from "lucide-react";

/** Floating back-to-top button whose ring fills with scroll progress. */
export default function BackToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setShow(v > 700));

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#home"
          aria-label="Back to top"
          className="group fixed bottom-6 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#141414]/90 backdrop-blur sm:right-8"
          initial={{ opacity: 0, scale: 0.4, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.4, y: 20 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
            <circle cx="28" cy="28" r="26" fill="none" stroke="#2a2a2a" strokeWidth="2" />
            <motion.circle
              cx="28"
              cy="28"
              r="26"
              fill="none"
              stroke="#00FCC4"
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp size={18} className="transition-transform duration-500 group-hover:-translate-y-1" aria-hidden />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
