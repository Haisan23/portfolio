"use client";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { nav, site } from "@/data/site";
import { EASE_OUT } from "@/lib/motion";
import Logo from "./Logo";
import RollText from "../ui/RollText";
import { GithubIcon, LinkedInIcon } from "../ui/Icons";

/** Giant name that rises letter by letter as the footer comes into view. */
function BigName() {
  const letters = Array.from(site.name.toUpperCase());
  const split = site.firstName.length;
  return (
    <div aria-hidden="true" className="select-none overflow-hidden px-2 pb-4 pt-10">
      <motion.p
        className="flex justify-center whitespace-nowrap text-[10.4vw] font-bold leading-[0.9] tracking-[-0.05em]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-40px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045 } } }}
      >
        {letters.map((c, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.06em]">
            <motion.span
              className={`inline-block ${i > split ? "text-outline" : "text-ink"}`}
              variants={{
                hidden: { y: "105%" },
                show: { y: "0%", transition: { duration: 1, ease: EASE_OUT } },
              }}
            >
              {c === " " ? "\u00A0" : c}
            </motion.span>
          </span>
        ))}
      </motion.p>
    </div>
  );
}

export default function Footer({ cvHref, year }: { cvHref: string | null; year: number }) {
  const connect = [
    site.links.linkedin && { href: site.links.linkedin, label: "LinkedIn", icon: <LinkedInIcon className="h-4 w-4" />, external: true },
    site.links.github && { href: site.links.github, label: "GitHub", icon: <GithubIcon className="h-4 w-4" />, external: true },
    { href: `mailto:${site.email}`, label: "Email", icon: <Mail size={16} aria-hidden />, external: false },
    cvHref && { href: cvHref, label: "Download CV", icon: <ArrowDown size={16} aria-hidden />, external: false, download: true },
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode; external: boolean; download?: boolean }[];

  return (
    <footer id="site-footer" className="relative overflow-hidden border-t border-line/70 pt-20">
      <div className="container-page grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <a href="#home" className="group inline-block" aria-label="Back to top">
            <Logo />
          </a>
          <p className="mt-5 max-w-sm leading-relaxed text-muted">
            Designing in Figma, building with React and Node.js, and always learning. Based in {site.location}.
          </p>
          <a href={`mailto:${site.email}`} className="group mt-7 inline-flex items-center gap-3 text-lg font-semibold transition-colors hover:text-accent sm:text-2xl">
            <RollText>{site.email}</RollText>
            <ArrowUpRight size={22} aria-hidden className="transition-transform duration-500 group-hover:rotate-45" />
          </a>
        </div>

        <nav aria-label="Footer">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Navigate</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="group inline-flex text-ink/85 transition-colors hover:text-accent">
                  <RollText>{n.label}</RollText>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">Connect</p>
          <ul className="mt-5 space-y-3">
            {connect.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(c.download ? { download: "" } : {})}
                  className="group inline-flex items-center gap-3 text-ink/85 transition-colors hover:text-accent"
                >
                  <span className="text-accent">{c.icon}</span>
                  <RollText>{c.label}</RollText>
                  {c.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <BigName />

      <div className="container-page flex flex-col gap-2 border-t border-line/60 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <p>Designed & built by {site.firstName} with Next.js, Motion and Lenis.</p>
      </div>
    </footer>
  );
}
