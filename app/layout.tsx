import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/300.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource-variable/jetbrains-mono";
import "lenis/dist/lenis.css";
import "./globals.css";
import { site } from "@/data/site";
import { skillGroups } from "@/data/skills";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  keywords: ["Haisan Thameem", "portfolio", "software engineering", "full-stack developer", "React", "Node.js", "SLIIT", "Sri Lanka"],
  authors: [{ name: site.name }],
  openGraph: { title: site.title, description: site.description, url: "/", siteName: site.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#0F0F0F", colorScheme: "dark" };

// Runs before paint: skip the intro animation on repeat visits in the same tab session.
const introScript = `try{if(sessionStorage.getItem("ht-intro"))document.documentElement.classList.add("intro-seen")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    email: `mailto:${site.email}`,
    jobTitle: site.roleLong,
    address: { "@type": "PostalAddress", addressLocality: "Colombo", addressCountry: "LK" },
    affiliation: { "@type": "CollegeOrUniversity", name: site.university },
    knowsAbout: skillGroups.flatMap((g) => g.items).slice(0, 20),
    knowsLanguage: ["English", "Tamil", "Sinhala"],
    sameAs: [site.links.linkedin, site.links.github].filter(Boolean),
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <noscript>
          <style>{`#preloader{display:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-accent focus:px-5 focus:py-3 focus:text-bg"
        >
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
