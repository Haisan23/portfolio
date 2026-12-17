"use client";
import { motion } from "motion/react";
import { EASE_OUT } from "@/lib/motion";

export type HeadingLine = { text: string; tone?: "accent" | "outline" | "muted" };

/** Template-style label: green ring dot, index and a line that draws itself. */
export function SectionLabel({ children, index }: { children: string; index?: string }) {
  return (
    <motion.p
      className="mb-6 flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.22em] text-accent"
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: EASE_OUT }}
    >
      <span className="ring-dot" aria-hidden="true" />
      {index && <span className="text-muted">{index}</span>}
      <span>{children}</span>
      <motion.span
        aria-hidden="true"
        className="h-px w-14 origin-left bg-accent/50"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay: 0.3, ease: EASE_OUT }}
      />
    </motion.p>
  );
}

const toneClass = { accent: "text-accent", outline: "text-outline", muted: "text-muted" } as const;

/** Each line slides up from behind a mask, one after another (triggered by the heading, not the clipped lines). */
export function RevealLines({
  lines,
  className = "",
  delay = 0,
  as = "h2",
}: {
  lines: HeadingLine[];
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p";
}) {
  const Tag = motion[as];
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
      {lines.map((l, i) => (
        <span key={i} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
          <motion.span
            className={`block ${l.tone ? toneClass[l.tone] : ""}`}
            data-text={l.tone === "outline" ? l.text : undefined}
            variants={{
              hidden: { y: "115%", rotate: 4 },
              show: { y: "0%", rotate: 0, transition: { duration: 1.05, delay: delay + i * 0.11, ease: EASE_OUT } },
            }}
            style={{ transformOrigin: "0% 100%" }}
          >
            {l.text}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export default function SectionHeading({
  label,
  index,
  lines,
  lead,
  aside,
}: {
  label: string;
  index?: string;
  lines: HeadingLine[];
  lead?: string;
  aside?: React.ReactNode;
}) {
  return (
    <div className="mb-14 grid gap-8 sm:mb-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
      <div>
        <SectionLabel index={index}>{label}</SectionLabel>
        <RevealLines
          lines={lines}
          className="text-[clamp(2.4rem,5.6vw,5rem)] font-semibold leading-[1.04] tracking-[-0.03em]"
        />
      </div>
      {(lead || aside) && (
        <div className="lg:justify-self-end">
          {lead && (
            <motion.p
              className="max-w-sm text-[15px] leading-relaxed text-muted sm:text-base"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: 0.3, ease: EASE_OUT }}
            >
              {lead}
            </motion.p>
          )}
          {aside}
        </div>
      )}
    </div>
  );
}
