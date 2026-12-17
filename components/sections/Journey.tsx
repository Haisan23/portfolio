"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { GraduationCap, Languages as LanguagesIcon, PenLine, Shield, Sparkles, Trophy, Users } from "lucide-react";
import { education, languages, leadership, type Activity } from "@/data/journey";
import { EASE_OUT, trackPointer } from "@/lib/motion";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

const activityIcons: Record<Activity["icon"], React.ComponentType<{ size?: number; className?: string }>> = {
  sparkles: Sparkles,
  shield: Shield,
  pen: PenLine,
  trophy: Trophy,
};

function SubHeading({ icon: Icon, children }: { icon: React.ComponentType<{ size?: number; className?: string }>; children: string }) {
  return (
    <h3 className="mb-8 flex items-center gap-3 text-lg font-semibold">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/10 text-accent">
        <Icon size={18} aria-hidden />
      </span>
      {children}
    </h3>
  );
}

function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), { stiffness: 120, damping: 30 });

  return (
    <div>
      <SubHeading icon={GraduationCap}>Education</SubHeading>
      <ol ref={ref} className="relative pl-11">
        <span aria-hidden="true" className="absolute bottom-3 left-[11px] top-3 w-px bg-line" />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-3 left-[11px] top-3 w-px origin-top bg-accent shadow-[0_0_14px_rgba(0,252,196,.8)]"
          style={{ scaleY }}
        />
        {education.map((e, i) => (
          <Reveal as="li" key={e.title} delay={i * 0.12} className="relative pb-14 last:pb-0">
            <span aria-hidden="true" className="absolute -left-11 top-0.5 grid h-6 w-6 place-items-center rounded-full border-2 border-accent bg-bg">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {i === 0 && <span className="animate-pulse-ring absolute inset-0 rounded-full border border-accent" />}
            </span>
            <p className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">
              {e.period}
              {e.badge && <span className="rounded-full border border-accent/40 px-2 py-0.5 text-[10px] tracking-[0.15em]">{e.badge}</span>}
            </p>
            <h4 className="mt-3 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">{e.title}</h4>
            <p className="mt-2 text-muted">{e.place}</p>
            {e.note && <p className="mt-3 text-sm leading-relaxed text-ink/80">{e.note}</p>}
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

export default function Journey() {
  return (
    <section id="journey" className="relative py-28 sm:py-36">
      <div className="container-page">
        <SectionHeading
          label="Journey"
          index="05"
          lines={[{ text: "Education &" }, { text: "leadership.", tone: "accent" }]}
          lead="Where I've studied, and the roles that taught me to lead, organize and work with people."
        />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <Timeline />

          <div>
            <SubHeading icon={Users}>Leadership & activities</SubHeading>
            <ul className="grid gap-4 sm:grid-cols-2">
              {leadership.map((a, i) => {
                const Icon = activityIcons[a.icon];
                return (
                  <motion.li
                    key={a.title}
                    initial={{ opacity: 0, x: 40, filter: "blur(6px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.9, delay: i * 0.08, ease: EASE_OUT }}
                  >
                    <div className="card spotlight group h-full p-6" onPointerMove={trackPointer}>
                      <span className="grid h-11 w-11 place-items-center rounded-xl border border-accent/30 text-accent transition-all duration-500 group-hover:rotate-12 group-hover:bg-accent group-hover:text-bg">
                        <Icon size={20} aria-hidden />
                      </span>
                      <h4 className="mt-5 font-semibold leading-snug">{a.title}</h4>
                      <p className="mt-1 text-xs text-accent/90">{a.org}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{a.note}</p>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-20">
          <SubHeading icon={LanguagesIcon}>Languages</SubHeading>
          <ul className="grid gap-4 sm:grid-cols-3">
            {languages.map((l, i) => (
              <Reveal as="li" key={l.name} delay={i * 0.1}>
                <div className="card spotlight h-full p-6" onPointerMove={trackPointer}>
                  <p className="text-2xl font-semibold tracking-tight">{l.name}</p>
                  <p className="mt-1 text-sm text-muted">{l.level}</p>
                  <div className="mt-6 flex gap-1.5" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, d) => (
                      <motion.span
                        key={d}
                        className="h-1.5 flex-1 rounded-full"
                        initial={{ backgroundColor: "#2a2a2a" }}
                        whileInView={{ backgroundColor: d < l.score ? "#00FCC4" : "#2a2a2a" }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.35 + d * 0.12, duration: 0.4 }}
                      />
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
