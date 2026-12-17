"use client";
import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, otherProjects, projects, type Project } from "@/data/projects";
import { EASE_OUT } from "@/lib/motion";
import SectionHeading from "../ui/SectionHeading";
import ProjectCover from "../ui/ProjectCover";
import RollText from "../ui/RollText";
import ProjectModal from "./ProjectModal";

const pad = (n: number) => String(n).padStart(2, "0");

function StackCard({
  p,
  i,
  n,
  progress,
  onOpen,
}: {
  p: Project;
  i: number;
  n: number;
  progress: MotionValue<number>;
  onOpen: (slug: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const coverScale = useTransform(scrollYProgress, [0, 1], [1.35, 1]);
  const targetScale = 1 - (n - i) * 0.04;
  const scale = useTransform(progress, [i / n, 1], [1, targetScale]);
  const dim = useTransform(progress, [i / n, Math.min(1, (i + 1.4) / n)], [0, i === n - 1 ? 0 : 0.55]);

  return (
    <div ref={ref} className="sticky top-0 flex h-[100svh] items-center justify-center">
      <motion.article
        style={{ scale, top: `calc(-3vh + ${i * 28}px)` }}
        className="relative grid h-[min(80svh,640px)] w-full origin-top grid-rows-[11rem_1fr] overflow-hidden rounded-[28px] border border-line bg-[#131313] shadow-[0_-24px_80px_-30px_rgba(0,0,0,.9)] sm:grid-rows-[14rem_1fr] lg:h-[min(76svh,600px)] lg:grid-cols-[1fr_1.12fr] lg:grid-rows-1"
      >
        <button
          type="button"
          onClick={() => onOpen(p.slug)}
          data-cursor="view"
          data-cursor-label="Open"
          aria-label={`Open case study: ${p.title}`}
          className="group relative m-2.5 overflow-hidden rounded-[20px] lg:order-2 lg:m-3"
        >
          <motion.div className="absolute inset-0" style={{ scale: coverScale }}>
            <div className="h-full w-full transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.06]">
              <ProjectCover glyph={p.glyph} />
            </div>
          </motion.div>
          <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-4 rounded-full bg-black/50 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-accent backdrop-blur">
            {p.category}
          </span>
        </button>

        <div className="relative flex min-h-0 flex-col p-6 sm:p-9 lg:order-1 lg:p-11">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs text-muted">
              <span className="text-accent">{pad(i + 1)}</span> / {pad(n)}
            </span>
            {p.status && (
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                {p.status}
              </span>
            )}
          </div>
          <h3 className="mt-5 text-[clamp(1.6rem,3.1vw,2.85rem)] font-semibold leading-[1.06] tracking-tight lg:mt-8">{p.title}</h3>
          <p className="mt-2 text-sm text-muted">{p.context}</p>
          <p className="mt-4 line-clamp-3 max-w-lg leading-relaxed text-ink/85 sm:line-clamp-none lg:mt-6">{p.summary}</p>
          <ul className="mt-6 hidden space-y-2.5 text-sm leading-relaxed text-muted xl:block">
            {p.highlights.slice(0, 2).map((h) => (
              <li key={h} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-5">
            <ul className="hidden flex-wrap gap-2 sm:flex" aria-label="Technologies">
              {p.stack.slice(0, 5).map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
              {p.stack.length > 5 && <li className="chip">+{p.stack.length - 5}</li>}
            </ul>
            <button type="button" onClick={() => onOpen(p.slug)} className="btn-outline group mt-5 !py-3">
              <RollText>View case study</RollText>
              <ArrowUpRight size={16} aria-hidden className="transition-transform duration-500 group-hover:rotate-45" />
            </button>
          </div>
        </div>

        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: dim }} />
      </motion.article>
    </div>
  );
}

function FeaturedStack({ onOpen }: { onOpen: (slug: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="relative">
      {featuredProjects.map((p, i) => (
        <StackCard key={p.slug} p={p} i={i} n={featuredProjects.length} progress={scrollYProgress} onOpen={onOpen} />
      ))}
    </div>
  );
}

function MoreProjects({ onOpen }: { onOpen: (slug: string) => void }) {
  const [hover, setHover] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 24, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 200, damping: 24, mass: 0.5 });
  const offset = featuredProjects.length;

  return (
    <div className="mt-16 sm:mt-20">
      <div className="mb-8 flex items-end justify-between gap-6">
        <h3 className="text-2xl font-semibold tracking-tight sm:text-4xl">More projects</h3>
        <span className="font-mono text-xs text-muted">({pad(otherProjects.length)})</span>
      </div>

      <ul
        className="border-t border-line"
        onPointerMove={(e) => {
          x.set(e.clientX);
          y.set(e.clientY);
        }}
        onPointerLeave={() => setHover(null)}
      >
        {otherProjects.map((p, i) => (
          <motion.li
            key={p.slug}
            className="border-b border-line"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, delay: i * 0.06, ease: EASE_OUT }}
          >
            <button
              type="button"
              onClick={() => onOpen(p.slug)}
              onPointerEnter={() => setHover(i)}
              data-cursor="view"
              data-cursor-label="Open"
              className="group relative grid w-full grid-cols-[2.25rem_1fr_auto] items-center gap-4 overflow-hidden py-6 text-left sm:grid-cols-[3.5rem_1fr_15rem_auto] sm:gap-6 sm:py-8"
            >
              <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-accent/[0.05] transition-transform duration-500 ease-in-out-quart group-hover:scale-y-100" />
              <span className="relative font-mono text-xs text-muted transition-colors group-hover:text-accent">{pad(offset + i + 1)}</span>
              <span className="relative min-w-0">
                <span className="block text-xl font-semibold tracking-tight transition-[transform,color] duration-500 ease-out-expo group-hover:translate-x-3 group-hover:text-accent sm:text-[2rem] sm:leading-tight">
                  {p.title}
                </span>
                <span className="mt-1 block text-sm text-muted sm:hidden">
                  {p.category} · {p.status ?? p.year}
                </span>
              </span>
              <span className="relative hidden text-sm text-muted sm:block">
                {p.category}
                <span className="block text-xs text-muted/80">{p.status ?? p.year}</span>
              </span>
              <span className="relative grid h-11 w-11 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
                <ArrowUpRight size={18} aria-hidden />
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      {/* cover preview that trails the cursor (desktop) */}
      <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block" style={{ x: sx, y: sy }}>
        <motion.div
          className="-ml-[160px] -mt-[105px] h-[210px] w-[320px] overflow-hidden rounded-2xl border border-accent/30 shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)]"
          initial={false}
          animate={{ scale: hover !== null ? 1 : 0, opacity: hover !== null ? 1 : 0, rotate: hover !== null ? -4 : 6 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        >
          <div
            className="h-full w-full transition-transform duration-700 ease-out-expo"
            style={{ transform: `translateY(${-(hover ?? 0) * 100}%)` }}
          >
            {otherProjects.map((p) => (
              <div key={p.slug} className="h-full w-full">
                <ProjectCover glyph={p.glyph} />
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const index = projects.findIndex((p) => p.slug === openSlug);
  const open = index >= 0 ? projects[index] : null;
  const onClose = useCallback(() => setOpenSlug(null), []);
  const onNav = useCallback(
    (dir: 1 | -1) =>
      setOpenSlug((cur) => {
        const i = projects.findIndex((p) => p.slug === cur);
        if (i < 0) return cur;
        return projects[(i + dir + projects.length) % projects.length].slug;
      }),
    [],
  );

  return (
    <section id="projects" className="relative pt-28 sm:pt-36">
      <div className="container-page">
        <SectionHeading
          label="Portfolio"
          index="03"
          lines={[{ text: "Selected" }, { text: "projects.", tone: "accent" }]}
          lead={`${pad(projects.length)} projects across web, mobile, desktop, games and UI/UX. Open any of them for the full story.`}
        />
        <FeaturedStack onOpen={setOpenSlug} />
        <MoreProjects onOpen={setOpenSlug} />
      </div>
      <AnimatePresence>
        {open && <ProjectModal key="project-modal" project={open} index={index} total={projects.length} onClose={onClose} onNav={onNav} />}
      </AnimatePresence>
    </section>
  );
}
