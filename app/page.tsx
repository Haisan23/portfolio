import fs from "node:fs";
import path from "node:path";
import { site } from "@/data/site";
import Preloader from "@/components/intro/Preloader";
import Cursor from "@/components/layout/Cursor";
import BackgroundFX from "@/components/layout/BackgroundFX";
import ScrollProgress from "@/components/layout/ScrollProgress";
import Header from "@/components/layout/Header";
import BackToTop from "@/components/layout/BackToTop";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Journey from "@/components/sections/Journey";
import Contact from "@/components/sections/Contact";

const PHOTO_NAMES = ["profile.webp", "profile.png", "profile.jpg", "profile.jpeg", "profile.avif"];

export default function Home() {
  const pub = path.join(process.cwd(), "public");
  // Download CV buttons only appear when the PDF exists in /public/resume.
  const cvHref = fs.existsSync(path.join(pub, "resume", site.cvFile)) ? `/resume/${site.cvFile}` : null;
  // Drop your portrait in /public/images as profile.jpg/png/webp to replace the particle orb.
  const photo = PHOTO_NAMES.find((f) => fs.existsSync(path.join(pub, "images", f)));
  const photoSrc = photo ? `/images/${photo}` : null;
  const year = new Date().getFullYear();

  return (
    <>
      <Preloader />
      <Cursor />
      <BackgroundFX />
      <ScrollProgress />
      <Header cvHref={cvHref} />
      <main id="main">
        <Hero photoSrc={photoSrc} cvHref={cvHref} />
        <About cvHref={cvHref} />
        <Services />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer cvHref={cvHref} year={year} />
      <BackToTop />
    </>
  );
}
