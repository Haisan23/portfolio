"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { site } from "@/data/site";
import { EASE_OUT } from "@/lib/motion";
import ParticleOrb from "./ParticleOrb";

/**
 * Centre piece of the hero.
 * With public/images/profile.(webp|png|jpg|jpeg|avif): your portrait rises into place in front of a
 * particle halo and fades into the page at the bottom, like the reference template.
 * Without one: the interactive particle orb on its own.
 */
export default function HeroVisual({ photoSrc, ready }: { photoSrc: string | null; ready: boolean }) {
  return (
    <motion.div
      className="relative h-full w-full"
      initial={{ opacity: 0, scale: 0.9, filter: "blur(18px)" }}
      animate={ready ? { opacity: 1, scale: 1, filter: "blur(0px)" } : undefined}
      transition={{ duration: 1.8, ease: EASE_OUT, delay: 0.1 }}
    >
      <div className="absolute left-1/2 top-[46%] aspect-square h-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.14] blur-[90px]" />

      {photoSrc ? (
        <>
          {/* particle halo behind the portrait */}
          <div className="absolute inset-0 opacity-60 [mask-image:radial-gradient(circle_at_50%_45%,#000_38%,transparent_74%)]">
            <ParticleOrb />
          </div>
          <div className="absolute inset-0 flex items-end justify-center">
            <motion.div
              className="portrait-mask relative aspect-[4/5] h-full lg:h-[80%] xl:h-[90%]"
              initial={{ clipPath: "inset(100% 0% 0% 0%)", y: 70 }}
              animate={ready ? { clipPath: "inset(0% 0% 0% 0%)", y: 0 } : undefined}
              transition={{ duration: 1.7, ease: EASE_OUT, delay: 0.3 }}
            >
              <Image
                src={photoSrc}
                alt={`${site.name}, smiling in a black suit`}
                fill
                priority
                sizes="(min-width: 1024px) 680px, 90vw"
                className="object-contain object-bottom"
              />
            </motion.div>
          </div>
        </>
      ) : (
        <ParticleOrb />
      )}
    </motion.div>
  );
}
