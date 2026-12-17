"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";

type Variant = "default" | "link" | "view" | "hidden";

/**
 * Two-part custom cursor: an exact dot plus a springy ring that grows over links
 * and turns into a "View" bubble over elements marked with data-cursor="view".
 * Only on mouse/trackpad devices, and never with reduced motion.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<Variant>("default");
  const [label, setLabel] = useState("View");
  const [visible, setVisible] = useState(false);
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 450, damping: 36, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 450, damping: 36, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t?.closest) return;
      if (t.closest("input, textarea, select, [contenteditable='true']")) return setVariant("hidden");
      const marked = t.closest<HTMLElement>("[data-cursor]");
      if (marked) {
        setLabel(marked.dataset.cursorLabel || "View");
        return setVariant(marked.dataset.cursor === "view" ? "view" : "link");
      }
      if (t.closest("a, button, [role='button'], label, summary")) return setVariant("link");
      setVariant("default");
    };
    const leave = () => setVisible(false);
    const press = () => setDown(true);
    const release = () => setDown(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    root.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      root.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      root.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  const show = visible && variant !== "hidden";
  const size = variant === "view" ? 96 : variant === "link" ? 58 : 34;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[150]">
      <motion.div className="absolute left-0 top-0" style={{ x: rx, y: ry }}>
        <motion.div
          className="grid place-items-center rounded-full border"
          style={{ x: "-50%", y: "-50%" }}
          initial={false}
          animate={{
            width: size,
            height: size,
            opacity: show ? 1 : 0,
            scale: down ? 0.82 : 1,
            backgroundColor:
              variant === "view" ? "rgba(0,252,196,1)" : variant === "link" ? "rgba(0,252,196,0.12)" : "rgba(0,252,196,0)",
            borderColor: variant === "view" ? "rgba(0,252,196,1)" : "rgba(0,252,196,0.55)",
          }}
          transition={{ type: "spring", stiffness: 320, damping: 26, mass: 0.7 }}
        >
          <AnimatePresence>
            {variant === "view" && (
              <motion.span
                key="label"
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-bg"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.4 }}
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
      <motion.div className="absolute left-0 top-0" style={{ x, y }}>
        <motion.div
          className="h-1.5 w-1.5 rounded-full bg-accent"
          style={{ x: "-50%", y: "-50%" }}
          animate={{ opacity: show && variant === "default" ? 1 : 0, scale: variant === "default" ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>
    </div>
  );
}
