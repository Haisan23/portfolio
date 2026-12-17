"use client";
import { motion } from "motion/react";
import { EASE_OUT } from "@/lib/motion";

type Props = {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "p" | "span";
};

/** Fades, lifts and un-blurs its children the first time they scroll into view. */
export default function Reveal({ children, delay = 0, y = 32, className, as = "div" }: Props) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.95, delay, ease: EASE_OUT }}
    >
      {children}
    </Tag>
  );
}
