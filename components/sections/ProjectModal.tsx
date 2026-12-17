"use client";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Play, X } from "lucide-react";
import type { Project } from "@/data/projects";
import { EASE_OUT } from "@/lib/motion";
import ProjectCover from "../ui/ProjectCover";
import { FigmaIcon, GithubIcon } from "../ui/Icons";

const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

export default function ProjectModal({
  project: p,
  index,
  total,
  onClose,
  onNav,
}: {
  project: Project;
  index: number;
  total: number;
  onClose: () => void;
  onNav: (dir: 1 | -1) => void;
}) {
  const lenis = useLenis();
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const handlers = useRef({ onClose, onNav });
  handlers.current = { onClose, onNav };

  // open: pause page scroll, make the page inert, trap focus; close: restore everything
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const page = [document.getElementById("main"), document.getElementById("site-footer"), document.querySelector("header")];
    page.forEach((el) => el?.setAttribute("inert", ""));
    lenis?.stop();
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handlers.current.onClose();
      else if (e.key === "ArrowRight") handlers.current.onNav(1);
      else if (e.key === "ArrowLeft") handlers.current.onNav(-1);
      else if (e.key === "Tab" && panelRef.current) {
        const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      page.forEach((el) => el?.removeAttribute("inert"));
      lenis?.start();
      previous?.focus?.({ preventScroll: true });
    };
  }, [lenis]);

  // jump back to the top when switching project
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [p.slug]);

  const links = [
    { href: p.links?.live, label: "Live demo", icon: <ArrowUpRight size={16} aria-hidden /> },
    { href: p.links?.github, label: "GitHub", icon: <GithubIcon className="h-4 w-4" /> },
    { href: p.links?.figma, label: "Figma", icon: <FigmaIcon className="h-4 w-4" /> },
    { href: p.links?.video, label: "Video demo", icon: <Play size={15} aria-hidden /> },
  ].filter((l): l is { href: string; label: string; icon: React.JSX.Element } => Boolean(l.href));

  return createPortal(
    <motion.div className="fixed inset-0 z-[80]" initial="hidden" animate="show" exit="hidden">
      <motion.div
        className="absolute inset-0 bg-black/75 backdrop-blur-md"
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
        transition={{ duration: 0.5 }}
      />
      <div ref={scrollRef} className="absolute inset-0 overflow-y-auto overscroll-contain" data-lenis-prevent onClick={onClose}>
        <div className="flex min-h-full items-start justify-center p-3 sm:p-8 lg:items-center">
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-[28px] border border-line bg-[#121212] shadow-[0_40px_140px_-30px_rgba(0,252,196,.35)]"
            variants={{
              hidden: { opacity: 0, y: 90, scale: 0.96, clipPath: "inset(12% 6% 12% 6% round 28px)" },
              show: {
                opacity: 1,
                y: 0,
                scale: 1,
                clipPath: "inset(0% 0% 0% 0% round 28px)",
                transition: { duration: 0.85, ease: EASE_OUT },
              },
            }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-black/40 backdrop-blur transition-all duration-500 hover:rotate-90 hover:border-accent hover:bg-accent hover:text-bg"
            >
              <X size={20} aria-hidden />
            </button>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
              >
                <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[16/7]">
                  <motion.div
                    className="absolute inset-0"
                    initial={{ scale: 1.25 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.4, ease: EASE_OUT }}
                  >
                    <ProjectCover glyph={p.glyph} />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-6 font-mono text-xs uppercase tracking-[0.2em] text-accent sm:left-10">
                    {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {p.category}
                  </p>
                </div>

                <div className="p-6 pt-4 sm:p-10 sm:pt-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 id="project-title" className="text-3xl font-semibold leading-tight tracking-tight sm:text-[2.6rem]">
                      {p.title}
                    </h3>
                    {p.status && (
                      <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                        {p.status}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-muted">{p.context}</p>
                  <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/90">{p.summary}</p>

                  <div className="mt-10 grid gap-10 md:grid-cols-[1.4fr_1fr]">
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">What I built</h4>
                      <ul className="mt-5 space-y-3.5">
                        {p.highlights.map((h, i) => (
                          <motion.li
                            key={h}
                            className="flex gap-3 leading-relaxed text-ink/85"
                            initial={{ opacity: 0, x: -16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease: EASE_OUT }}
                          >
                            <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                              <Check size={12} strokeWidth={3} aria-hidden />
                            </span>
                            {h}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Tech stack</h4>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {p.stack.map((s, i) => (
                          <motion.li
                            key={s}
                            className="rounded-lg border border-accent/30 bg-accent/[0.07] px-3 py-1.5 text-sm text-accent"
                            initial={{ opacity: 0, scale: 0.7 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 + i * 0.04, type: "spring", stiffness: 320, damping: 18 }}
                          >
                            {s}
                          </motion.li>
                        ))}
                      </ul>
                      {links.length > 0 && (
                        <div className="mt-8 flex flex-wrap gap-3">
                          {links.map((l) => (
                            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="btn-outline group !px-4 !py-2.5">
                              {l.icon} {l.label}
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between gap-4 border-t border-line px-6 py-5 sm:px-10">
              <button type="button" onClick={() => onNav(-1)} className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
                <ArrowLeft size={16} aria-hidden className="transition-transform duration-500 group-hover:-translate-x-1" /> Previous
              </button>
              <span className="hidden font-mono text-xs text-muted sm:block">Use ← → to browse · Esc to close</span>
              <button type="button" onClick={() => onNav(1)} className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
                Next <ArrowRight size={16} aria-hidden className="transition-transform duration-500 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>,
    document.body,
  );
}
