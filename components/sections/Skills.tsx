"use client";
import { motion } from "motion/react";
import { Brain, Code2, Database, Layers, Wrench } from "lucide-react";
import { marqueeRows, skillGroups, type SkillGroup } from "@/data/skills";
import { trackPointer } from "@/lib/motion";
import SectionHeading from "../ui/SectionHeading";
import VelocityMarquee from "../ui/VelocityMarquee";
import Reveal from "../ui/Reveal";
import { Star } from "../ui/Icons";

const icons: Record<SkillGroup["id"], React.ComponentType<{ size?: number; className?: string }>> = {
  languages: Code2,
  frameworks: Layers,
  databases: Database,
  concepts: Brain,
  tools: Wrench,
};

const span: Partial<Record<SkillGroup["id"], string>> = { concepts: "lg:col-span-2" };

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-28 sm:py-36">
      <div className="container-page">
        <SectionHeading
          label="Skills"
          index="04"
          lines={[{ text: "My tech" }, { text: "toolbox.", tone: "outline" }]}
          lead="The languages, frameworks and tools from my CV: the ones I've actually used to build the projects above."
        />
      </div>

      {/* scroll-velocity marquees: speed up, reverse and skew as you scroll */}
      <div className="space-y-1 py-4 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]" aria-hidden="true">
        <VelocityMarquee baseVelocity={-2.4}>
          {marqueeRows[0].map((s) => (
            <span key={s} className="flex items-center gap-8 px-4 text-[clamp(2.4rem,6.4vw,5.6rem)] font-semibold leading-[1.15] tracking-tight">
              {s}
              <Star className="h-[0.32em] w-[0.32em] text-accent" />
            </span>
          ))}
        </VelocityMarquee>
        <VelocityMarquee baseVelocity={2.4}>
          {marqueeRows[1].map((s) => (
            <span key={s} className="flex items-center gap-8 px-4 text-[clamp(2.4rem,6.4vw,5.6rem)] font-semibold leading-[1.15] tracking-tight">
              <span className="text-outline-muted">{s}</span>
              <Star className="h-[0.32em] w-[0.32em] text-accent/70" />
            </span>
          ))}
        </VelocityMarquee>
      </div>

      <div className="container-page mt-16">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, gi) => {
            const Icon = icons[g.id];
            return (
              <Reveal as="li" key={g.id} delay={(gi % 3) * 0.08} className={span[g.id] ?? ""}>
                <div className="card spotlight h-full p-7" onPointerMove={trackPointer}>
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent">
                      <Icon size={20} aria-hidden />
                    </span>
                    <span className="font-mono text-xs text-muted">{String(g.items.length).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{g.title}</h3>
                  <motion.ul
                    className="mt-5 flex flex-wrap gap-2"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-40px" }}
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045, delayChildren: 0.2 } } }}
                  >
                    {g.items.map((it) => (
                      <motion.li
                        key={it}
                        variants={{
                          hidden: { opacity: 0, scale: 0.6, y: 14 },
                          show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 320, damping: 18 } },
                        }}
                        whileHover={{ y: -3 }}
                        className="rounded-lg border border-line bg-elevated px-3.5 py-2 text-sm text-ink transition-colors duration-300 hover:border-accent/60 hover:text-accent"
                      >
                        {it}
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
