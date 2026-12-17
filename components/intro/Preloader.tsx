"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { useLenis } from "lenis/react";
import { useIntro } from "./IntroProvider";
import { site } from "@/data/site";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";

const WORDS = site.hero.lines.map((l) => l.text);
const OUTLINE_INDEX = Math.max(0, site.hero.lines.findIndex((l) => l.outline));
// curved trailing edge that flattens as the curtain lifts
const CURVE = "M0 0 L100 0 L100 0 Q50 100 0 0 Z";
const FLAT = "M0 0 L100 0 L100 0 Q50 0 0 0 Z";

export default function Preloader() {
  const { setReady } = useIntro();
  const lenis = useLenis();
  const [visible, setVisible] = useState(true);
  const [word, setWord] = useState(0);
  const progress = useMotionValue(0);
  const pct = useTransform(progress, (v) => String(Math.round(v)).padStart(3, "0"));
  const bar = useTransform(progress, [0, 100], [0, 1]);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (root.classList.contains("intro-seen") || reduce) {
      setVisible(false);
      setReady(true);
      return;
    }
    root.classList.add("is-loading");
    let cancelled = false;
    const step = 100 / WORDS.length;
    const unsub = progress.on("change", (v) => setWord(Math.min(WORDS.length - 1, Math.floor(v / step))));
    const controls = animate(progress, 100, { duration: 2.1, ease: [0.65, 0, 0.35, 1] });
    controls.then(async () => {
      try {
        await document.fonts.ready;
      } catch {
        /* fonts API unavailable: carry on */
      }
      if (cancelled) return;
      try {
        sessionStorage.setItem("ht-intro", "1");
      } catch {
        /* private mode: the intro simply plays again next time */
      }
      root.classList.remove("is-loading");
      setVisible(false);
      setReady(true);
    });
    return () => {
      cancelled = true;
      controls.stop();
      unsub();
      root.classList.remove("is-loading");
    };
  }, [progress, setReady]);

  // pause smooth scrolling while the intro plays
  useEffect(() => {
    if (!lenis) return;
    if (visible) lenis.stop();
    else lenis.start();
  }, [lenis, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="preloader"
          key="preloader"
          aria-hidden="true"
          className="fixed inset-0 z-[120] bg-[#0b0b0b] text-ink"
          exit={{ y: "-100%" }}
          transition={{ duration: 1.05, ease: EASE_IN_OUT, delay: 0.1 }}
        >
          <motion.div
            className="relative flex h-full flex-col justify-between p-6 sm:p-10"
            exit={{ opacity: 0, y: -70 }}
            transition={{ duration: 0.6, ease: EASE_IN_OUT }}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2.5 text-sm font-semibold sm:text-base">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-sm font-bold text-bg">H</span>
                {site.name}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">Portfolio</span>
            </div>

            <div className="flex justify-center">
              <div className="relative h-[1.12em] overflow-hidden text-[clamp(3.2rem,11vw,9rem)] font-semibold leading-[1.1] tracking-tight">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={word}
                    data-text={WORDS[word]}
                    className={`block ${word === OUTLINE_INDEX ? "text-outline" : ""}`}
                    initial={{ y: "105%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-105%" }}
                    transition={{ duration: 0.6, ease: EASE_OUT }}
                  >
                    {WORDS[word]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <div className="flex items-end justify-between gap-6">
              <p className="hidden max-w-[17rem] font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-muted sm:block">
                {site.roleLong} · {site.university}
              </p>
              <p className="ml-auto font-mono text-[clamp(3rem,9vw,7rem)] font-medium leading-none tabular-nums">
                <motion.span>{pct}</motion.span>
                <span className="text-accent">%</span>
              </p>
            </div>
            <motion.span className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-accent" style={{ scaleX: bar }} />
          </motion.div>

          <svg
            className="pointer-events-none absolute left-0 top-full h-[18vh] w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.path
              fill="#0b0b0b"
              d={CURVE}
              initial={{ d: CURVE }}
              exit={{ d: FLAT }}
              transition={{ duration: 1, ease: EASE_IN_OUT, delay: 0.35 }}
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
