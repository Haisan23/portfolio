"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { nav, site } from "@/data/site";
import { useIntro } from "../intro/IntroProvider";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";
import Logo from "./Logo";
import RollText from "../ui/RollText";
import { LinkedInIcon, GithubIcon } from "../ui/Icons";

const ORIGIN = "calc(100% - 42px) 38px";

export default function Header({ cvHref }: { cvHref: string | null }) {
  const { ready } = useIntro();
  const lenis = useLenis();
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const wasOpen = useRef(false);
  const { scrollY } = useScroll();

  // glass background once scrolled; hide while scrolling down, reveal on scroll up
  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(v > 30);
    if (Math.abs(v - prev) > 4) setHidden(v > prev && v > 260);
  });

  // highlight the section in view
  useEffect(() => {
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // mobile menu: pause scrolling, make the page behind inert, close on Escape
  useEffect(() => {
    const page = [document.getElementById("main"), document.getElementById("site-footer")];
    if (open) {
      lenis?.stop();
      wasOpen.current = true;
    } else if (wasOpen.current) {
      lenis?.start();
      wasOpen.current = false;
    }
    page.forEach((el) => el?.toggleAttribute("inert", open));
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open, lenis]);

  const cta = cvHref
    ? { href: cvHref, label: "Download CV", download: true }
    : { href: "#contact", label: "Let's Talk", download: false };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ y: -110, opacity: 0 }}
        animate={ready ? { y: hidden && !open ? -110 : 0, opacity: 1 } : { y: -110, opacity: 0 }}
        transition={{ duration: 0.8, ease: hidden ? EASE_IN_OUT : EASE_OUT, delay: ready && !scrolled ? 0.55 : 0 }}
      >
        <div
          className={`border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
            scrolled || open ? "border-white/[0.06] bg-[#0f0f0f]/80 backdrop-blur-xl" : "border-transparent"
          }`}
        >
          <div className="container-page flex h-[76px] items-center justify-between gap-6">
            <a href="#home" className="group" aria-label={`${site.name}, back to top`}>
              <Logo />
            </a>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center">
                {nav.map((n) => (
                  <li key={n.id}>
                    <a
                      href={`#${n.id}`}
                      aria-current={active === n.id ? "true" : undefined}
                      className={`group relative block px-3 py-2 text-[14px] font-medium transition-colors xl:px-4 ${
                        active === n.id ? "text-accent" : "text-ink/85 hover:text-ink"
                      }`}
                    >
                      <RollText>{n.label}</RollText>
                      {active === n.id && (
                        <motion.span
                          layoutId="nav-dot"
                          className="absolute inset-x-0 -bottom-0.5 mx-auto h-1 w-1 rounded-full bg-accent"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={cta.href}
                download={cta.download ? "" : undefined}
                className="group hidden items-center gap-3 rounded-[10px] border border-accent/55 px-4 py-2.5 text-sm font-medium transition-colors duration-300 hover:border-accent hover:bg-accent/10 sm:inline-flex"
              >
                <RollText>{cta.label}</RollText>
                <span className="grid h-5 w-5 place-items-center rounded-full bg-ink text-bg transition-[transform,background-color] duration-500 group-hover:rotate-[360deg] group-hover:bg-accent">
                  {cta.download ? <ArrowDown size={12} strokeWidth={2.6} /> : <ArrowUpRight size={12} strokeWidth={2.6} />}
                </span>
              </a>

              <button
                type="button"
                className="relative grid h-11 w-11 place-items-center rounded-full border border-line transition-colors hover:border-accent lg:hidden"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((o) => !o)}
              >
                <motion.span
                  className="absolute h-[2px] w-5 rounded-full bg-ink"
                  animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
                  transition={{ duration: 0.4, ease: EASE_IN_OUT }}
                />
                <motion.span
                  className="absolute h-[2px] rounded-full bg-ink"
                  animate={open ? { rotate: -45, y: 0, width: 20 } : { rotate: 0, y: 4, width: 14 }}
                  style={{ right: 12 }}
                  transition={{ duration: 0.4, ease: EASE_IN_OUT }}
                />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 overflow-y-auto bg-[#0c0c0c] lg:hidden"
            data-lenis-prevent
            initial={{ clipPath: `circle(0% at ${ORIGIN})` }}
            animate={{ clipPath: `circle(150% at ${ORIGIN})` }}
            exit={{ clipPath: `circle(0% at ${ORIGIN})` }}
            transition={{ duration: 0.8, ease: EASE_IN_OUT }}
          >
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
            <div className="container-page relative flex min-h-full flex-col pb-10 pt-28">
              <nav aria-label="Mobile">
                <ul>
                  {nav.map((n, i) => (
                    <li key={n.id} className="overflow-hidden">
                      <motion.a
                        href={`#${n.id}`}
                        onClick={() => setOpen(false)}
                        className="group flex items-baseline gap-4 py-1.5 text-[clamp(2.1rem,9vw,3.2rem)] font-semibold leading-tight"
                        initial={{ y: "110%" }}
                        animate={{ y: 0, transition: { delay: 0.25 + i * 0.06, duration: 0.7, ease: EASE_OUT } }}
                        exit={{ y: "110%", transition: { duration: 0.3, ease: EASE_IN_OUT } }}
                      >
                        <span className="font-mono text-xs font-normal text-accent">{String(i + 1).padStart(2, "0")}</span>
                        <span className={`transition-transform duration-500 group-hover:translate-x-2 ${active === n.id ? "text-accent" : ""}`}>
                          {n.label}
                        </span>
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </nav>

              <motion.div
                className="mt-auto space-y-5 pt-12"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.65, duration: 0.6 } }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
              >
                {cvHref && (
                  <a href={cvHref} download className="btn-outline group w-full">
                    Download CV <ArrowDown size={16} aria-hidden />
                  </a>
                )}
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                  <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-ink">
                    <Mail size={16} className="text-accent" aria-hidden /> {site.email}
                  </a>
                  {site.links.linkedin && (
                    <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-ink">
                      <LinkedInIcon className="h-4 w-4 text-accent" /> LinkedIn
                    </a>
                  )}
                  {site.links.github && (
                    <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-ink">
                      <GithubIcon className="h-4 w-4 text-accent" /> GitHub
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
