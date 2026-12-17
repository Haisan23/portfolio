"use client";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type Variants } from "motion/react";
import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import { site } from "@/data/site";
import { useIntro } from "../intro/IntroProvider";
import { EASE_OUT } from "@/lib/motion";
import Magnetic from "../ui/Magnetic";
import RollText from "../ui/RollText";
import { GithubIcon, LinkedInIcon } from "../ui/Icons";
import HeroVisual from "./HeroVisual";

const column: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.75 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease: EASE_OUT } },
};
const bottom: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 1.15 } } };

export default function Hero({ photoSrc, cvHref }: { photoSrc: string | null; cvHref: string | null }) {
  const { ready } = useIntro();
  const ref = useRef<HTMLElement>(null);

  // scroll-out: the three lines drift apart, the visual sinks, the copy fades
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const lineX = [
    useTransform(scrollYProgress, [0, 1], ["0%", "-16%"]),
    useTransform(scrollYProgress, [0, 1], ["0%", "10%"]),
    useTransform(scrollYProgress, [0, 1], ["0%", "-7%"]),
  ];
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 170]);
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // pointer parallax: text and visual move in opposite directions
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 50, damping: 18 });
  const smy = useSpring(my, { stiffness: 50, damping: 18 });
  const textX = useTransform(smx, [-0.5, 0.5], [12, -12]);
  const textY = useTransform(smy, [-0.5, 0.5], [8, -8]);
  const visX = useTransform(smx, [-0.5, 0.5], [-20, 20]);
  const visY = useTransform(smy, [-0.5, 0.5], [-12, 12]);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  const socials = [
    site.links.linkedin && { href: site.links.linkedin, label: "LinkedIn", icon: <LinkedInIcon className="h-4 w-4" />, external: true },
    site.links.github && { href: site.links.github, label: "GitHub", icon: <GithubIcon className="h-4 w-4" />, external: true },
    { href: `mailto:${site.email}`, label: "Email", icon: <Mail size={16} aria-hidden />, external: false },
    cvHref && { href: cvHref, label: "Resume", icon: <ArrowDown size={16} aria-hidden />, external: false, download: true },
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode; external: boolean; download?: boolean }[];

  return (
    <section id="home" ref={ref} className="relative isolate overflow-hidden" aria-label="Introduction">
      <div className="container-page relative flex min-h-[100svh] flex-col pb-8 pt-28 lg:grid lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:items-center lg:gap-x-8 lg:pt-24">
        {/* visual: in-flow on mobile, behind everything on desktop */}
        <motion.div
          className={`pointer-events-none relative order-2 -mx-5 my-4 sm:-mx-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-0 lg:-z-10 lg:mx-0 lg:my-0 lg:h-auto lg:max-h-none ${
            photoSrc ? "h-[104vw] max-h-[560px] min-h-[340px]" : "h-[64vw] max-h-[460px] min-h-[280px]"
          }`}
          style={{ y: visualY, scale: visualScale }}
        >
          <motion.div className="h-full w-full" style={{ x: visX, y: visY }}>
            <HeroVisual photoSrc={photoSrc} ready={ready} />
          </motion.div>
        </motion.div>

        {/* stacked headline (right-aligned on desktop, like the template) */}
        <motion.h1
          className="order-1 text-[clamp(3.5rem,17vw,6.25rem)] font-semibold leading-[0.96] tracking-[-0.035em] lg:col-span-5 lg:row-start-1 lg:text-right lg:text-[clamp(4.6rem,7.5vw,8.1rem)]"
          style={{ x: textX, y: textY }}
        >
          <span className="sr-only">{site.name}, {site.roleLong}. </span>
          {site.hero.lines.map((l, i) => (
            <motion.span key={l.text} className="block" style={{ x: lineX[i] ?? 0 }}>
              <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                <motion.span
                  className={`block ${l.outline ? "text-outline font-medium transition-colors duration-700 hover:text-accent/90" : ""}`}
                  data-text={l.outline ? l.text : undefined}
                  initial={{ y: "112%", rotate: 6 }}
                  animate={ready ? { y: "0%", rotate: 0 } : undefined}
                  transition={{ duration: 1.25, ease: EASE_OUT, delay: 0.3 + i * 0.13 }}
                  style={{ transformOrigin: "0% 100%" }}
                >
                  {l.text}
                </motion.span>
              </span>
            </motion.span>
          ))}
        </motion.h1>

        {/* right column */}
        <motion.div className="order-3 lg:col-span-4 lg:col-start-9 lg:row-start-1" style={{ y: copyY, opacity: fade }}>
          <motion.div variants={column} initial="hidden" animate={ready ? "show" : "hidden"}>
            {site.availability.show && (
              <motion.p
                variants={item}
                className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-ink/90 backdrop-blur"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-ring absolute inset-0 rounded-full bg-accent" />
                  <span className="relative h-2 w-2 rounded-full bg-accent" />
                </span>
                {site.availability.label}
              </motion.p>
            )}
            <motion.p variants={item} className="text-[clamp(1.75rem,2.6vw,2.5rem)] font-semibold leading-[1.15] tracking-tight">
              {site.hero.tagline.map((t) => (
                <span key={t} className="block">
                  {t}
                </span>
              ))}
            </motion.p>
            <motion.p variants={item} className="mt-5 max-w-[25rem] text-[15px] leading-relaxed text-muted">
              {site.hero.intro}
            </motion.p>
            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3 xl:gap-4">
              <Magnetic>
                <a href="#projects" className="btn-solid group lg:!px-5 xl:!px-6">
                  <RollText>View My Work</RollText>
                  <ArrowRight size={16} aria-hidden className="transition-transform duration-500 group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="btn-outline group lg:!px-5 xl:!px-6">
                  <RollText>Let&apos;s Talk</RollText>
                </a>
              </Magnetic>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* bottom strip: note · name label · socials */}
        <motion.div
          className="order-4 mt-12 grid gap-7 lg:col-span-12 lg:row-start-2 lg:mt-0 lg:grid-cols-3 lg:items-end"
          variants={bottom}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
        >
          <motion.p variants={item} className="max-w-[17.5rem] border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted">
            {site.hero.note}
          </motion.p>
          <motion.p variants={item} className="flex items-center gap-3 text-sm font-medium lg:mb-14 lg:justify-center lg:self-start">
            <span className="ring-dot" aria-hidden="true" />
            <span className="whitespace-nowrap">
              {site.name} <span className="text-muted">—</span> <span className="font-normal text-ink/80">{site.role}</span>
            </span>
          </motion.p>
          <motion.ul variants={item} className="flex flex-wrap items-center gap-x-5 gap-y-3 lg:flex-nowrap lg:justify-end xl:gap-x-6" aria-label="Links">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(s.download ? { download: "" } : {})}
                  className="group flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-ink"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#1a1a1a] text-accent transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-accent group-hover:text-bg">
                    {s.icon}
                  </span>
                  {s.label}
                  {s.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
