"use client";
import { motion } from "motion/react";
import { ArrowRight, Brain, Gamepad2, Monitor, PenTool, Smartphone } from "lucide-react";
import { services, type Service } from "@/data/services";
import { EASE_OUT, trackPointer } from "@/lib/motion";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import RollText from "../ui/RollText";

const icons: Record<Service["id"], React.ComponentType<{ size?: number; className?: string }>> = {
  web: Monitor,
  mobile: Smartphone,
  design: PenTool,
  games: Gamepad2,
};

export default function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div className="container-page">
        <SectionHeading
          label="Services"
          index="02"
          lines={[{ text: "What I" }, { text: "can build.", tone: "outline" }]}
          lead="From a Figma prototype to a working full-stack app: the kinds of work I've already delivered across my projects."
        />

        <ul className="grid gap-5 md:grid-cols-2" style={{ perspective: 1200 }}>
          {services.map((s, i) => {
            const Icon = icons[s.id];
            return (
              <motion.li
                key={s.id}
                initial={{ opacity: 0, y: 70, rotateX: 14 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1.05, delay: (i % 2) * 0.12, ease: EASE_OUT }}
                style={{ transformOrigin: "50% 100%" }}
              >
                <article className="card spotlight group h-full p-7 transition-colors duration-500 hover:bg-[#171717] sm:p-9" onPointerMove={trackPointer}>
                  <div className="flex items-start justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl border border-accent/30 bg-accent/[0.06] text-accent transition-all duration-500 ease-out-expo group-hover:-rotate-[8deg] group-hover:scale-110 group-hover:bg-accent group-hover:text-bg">
                      <Icon size={24} aria-hidden />
                    </span>
                    <span className="font-mono text-sm text-muted transition-colors duration-500 group-hover:text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-10 text-2xl font-semibold tracking-tight sm:text-[1.75rem]">{s.title}</h3>
                  <p className="mt-4 max-w-md leading-relaxed text-muted">{s.description}</p>
                  <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${s.title} tools`}>
                    {s.tags.map((t) => (
                      <li key={t} className="chip transition-colors duration-300 group-hover:border-accent/30">
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </motion.li>
            );
          })}
        </ul>

        <Reveal className="mt-5">
          <div className="conic-border rounded-3xl">
            <div className="flex flex-col gap-6 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
              <div className="flex items-center gap-5">
                <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent text-bg">
                  <span className="animate-pulse-ring absolute inset-0 rounded-2xl bg-accent/60" />
                  <Brain size={24} aria-hidden className="relative" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Now building</p>
                  <p className="mt-1.5 text-lg font-semibold leading-snug sm:text-xl">
                    An AI/ML-powered web system, my final year project
                  </p>
                </div>
              </div>
              <a href="#projects" className="btn-outline group shrink-0">
                <RollText>See the project</RollText>
                <ArrowRight size={16} aria-hidden className="transition-transform duration-500 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
