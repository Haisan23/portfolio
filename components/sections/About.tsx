"use client";
import { Fragment, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowDown } from "lucide-react";
import { site } from "@/data/site";
import { trackPointer } from "@/lib/motion";
import SectionHeading from "../ui/SectionHeading";
import RotatingBadge from "../ui/RotatingBadge";
import Counter from "../ui/Counter";
import Reveal from "../ui/Reveal";
import RollText from "../ui/RollText";
import Magnetic from "../ui/Magnetic";
import { LinkedInIcon } from "../ui/Icons";

/** "*text*" segments are highlighted. */
function tokenize(text: string) {
  return text
    .split("*")
    .flatMap((seg, i) => seg.split(/\s+/).filter(Boolean).map((word) => ({ word, hl: i % 2 === 1 })));
}

function Word({ children, progress, range, hl }: { children: string; progress: MotionValue<number>; range: [number, number]; hl: boolean }) {
  const opacity = useTransform(progress, range, [0.13, 1]);
  return (
    <motion.span style={{ opacity }} className={hl ? "text-accent" : "text-ink"}>
      {children}
    </motion.span>
  );
}

/** Big statement whose words light up one by one as you scroll through it. */
function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const tokens = tokenize(text);
  return (
    <p ref={ref} className="max-w-[68rem] text-[clamp(1.65rem,3.4vw,3.15rem)] font-medium leading-[1.28] tracking-[-0.02em]">
      {tokens.map((t, i) => {
        const start = i / tokens.length;
        return (
          <Fragment key={i}>
            <Word progress={scrollYProgress} range={[start, start + 1 / tokens.length]} hl={t.hl}>
              {t.word}
            </Word>{" "}
          </Fragment>
        );
      })}
    </p>
  );
}

export default function About({ cvHref }: { cvHref: string | null }) {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="container-page">
        <SectionHeading
          label="About Me"
          index="01"
          lines={[{ text: "Turning ideas into" }, { text: "working products.", tone: "accent" }]}
          aside={
            <div className="hidden lg:block">
              <RotatingBadge text="Open to internships • Entry-level roles • " href="#contact" label="Contact me about internships and entry-level roles" />
            </div>
          }
        />

        <ScrollWords text={site.about.statement} />

        <div className="mt-20 grid gap-12 lg:mt-28 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <ul className="grid grid-cols-2 gap-4 self-start">
            {site.stats.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 0.08}>
                <div className="card spotlight h-full p-5 sm:p-7" onPointerMove={trackPointer}>
                  <p className="text-[clamp(2.5rem,5vw,4rem)] font-semibold leading-none tracking-tight">
                    <Counter to={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-3 text-sm leading-snug text-muted">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <div>
            {site.about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.12}>
                <p className={`mb-6 leading-relaxed ${i === 0 ? "text-xl text-ink sm:text-[1.4rem] sm:leading-snug" : "text-[17px] text-muted"}`}>{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.25} className="mt-9 flex flex-wrap items-center gap-4">
              {cvHref && (
                <Magnetic>
                  <a href={cvHref} download className="btn-outline group">
                    <RollText>Download CV</RollText>
                    <ArrowDown size={16} aria-hidden className="transition-transform duration-500 group-hover:translate-y-0.5" />
                  </a>
                </Magnetic>
              )}
              {site.links.linkedin && (
                <Magnetic>
                  <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn-solid group">
                    <LinkedInIcon className="h-4 w-4" />
                    <RollText>LinkedIn</RollText>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </Magnetic>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
