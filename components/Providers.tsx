"use client";
import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { ReactLenis, useLenis } from "lenis/react";
import { IntroProvider } from "./intro/IntroProvider";

/** Smooth-scrolls every in-page "#section" link through Lenis (works even while a menu has paused scrolling). */
function AnchorLinks() {
  const lenis = useLenis();
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const hash = a.getAttribute("href") ?? "";
      const target = hash.length > 1 ? (document.getElementById(hash.slice(1)) as HTMLElement | null) : null;
      if (!target) return;
      e.preventDefault();
      const focusTarget = () => {
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      };
      if (lenis) {
        lenis.start();
        requestAnimationFrame(() =>
          lenis.scrollTo(target, { offset: 0, duration: 1.4, force: true, onComplete: focusTarget }),
        );
      } else {
        target.scrollIntoView({ behavior: "smooth" });
        focusTarget();
      }
      history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis]);
  return null;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.085, smoothWheel: true, respectReducedMotion: true }}>
        <AnchorLinks />
        <IntroProvider>{children}</IntroProvider>
      </ReactLenis>
    </MotionConfig>
  );
}
