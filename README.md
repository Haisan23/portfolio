# Haisan Thameem: Portfolio (Next.js)

Dark, neon-green portfolio modelled on the reference template (stacked hero headline with an outlined
middle word, centre portrait, tagline + two buttons on the right, socials along the bottom), rebuilt with
the content from the **17 Dec 2026 CV**.

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS 3 · Motion 12 · Lenis smooth scroll.
No database, backend or API keys. Everything is driven from the files in `data/`.

## Run it

Requires **Node.js 20.9 or newer**.

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run typecheck
```

## Edit your content (no component changes needed)

| What | File |
|---|---|
| Name, email, phone, LinkedIn/GitHub, availability pill, hero words, About text, stats | `data/site.ts` |
| Projects (9, from the CV). Add live/GitHub/Figma/video links as you get them | `data/projects.ts` |
| Skills + the two scrolling marquee rows | `data/skills.ts` |
| "What I do" service cards | `data/services.ts` |
| Education, leadership, languages | `data/journey.ts` |
| Colours and fonts | `tailwind.config.ts`, `app/globals.css` |

Anything left as `""` (GitHub, Figma, live demo, video, phone) is **hidden automatically**.
Projects with `featured: true` go in the stacking cards; the rest appear in the "More projects" list.

### Your photo
Your portrait is already in place: `public/images/profile.webp` (background removed, cropped head to jacket hem).
It rises into the hero in front of the particle halo and fades into the page, like the reference template.
To swap it, replace that file (a transparent PNG/WebP cut-out looks best; a normal photo also works).
Delete every `public/images/profile.*` file to go back to the particle orb on its own.

### Download CV
`public/resume/Haisan_Thameem_CV.pdf` is your CV with the **References section changed to "Available on request."**
so your referees' phone numbers aren't published. Replace the file to update it; delete it to hide every
Download CV button.

### Contact form
No server needed: the form validates, then opens the visitor's email app with the message pre-filled (`mailto:`).

## Animations

- **Intro preloader:** 000→100% counter, hero words cycling, then a curtain that lifts with a curved edge (once per tab session)
- **Smooth scrolling** with Lenis, including every in-page link
- **Custom cursor:** dot + springy ring that grows over links and becomes an "Open" bubble over projects
- **Hero:** masked line-by-line headline reveal, glinting outlined word, your portrait rising into place in front of an
  interactive 3D particle halo (rotates, follows the cursor, parts around it, orbiting rings), pointer parallax, and a
  scroll-out where the lines drift apart
- **Headings:** line-by-line mask reveals; About statement **lights up word by word** as you scroll
- **Projects:** sticky **stacking cards** that scale and dim as the next one lands, parallax covers, a list with a
  **cover preview that trails the cursor**, and a case-study modal (← → to browse, Esc to close, focus trapped)
- **Skills:** marquees that speed up, reverse and skew with **scroll velocity**; chips that pop in
- **Everywhere:** magnetic buttons, letter-roll hover text, cursor-following card spotlights, animated counters,
  rotating conic border, timeline that draws on scroll, rotating text badges, film grain, scroll progress bar,
  hide-on-scroll header, circular mobile menu, back-to-top ring, letter-by-letter footer name
- **Project covers** are generated, lightly animated SVG art (swap for real screenshots any time)

All motion respects `prefers-reduced-motion`: the intro, smooth scroll, custom cursor and looping animations switch off,
and the orb draws a single still frame.

## Deploy
Push to GitHub and import into Vercel (zero config), or any Node host. Set `NEXT_PUBLIC_SITE_URL` to your real
domain for correct SEO and social-preview URLs.

## Still to fill in
- GitHub profile URL and project repo/demo/Figma links
- Your CV lists the Personal Portfolio project as MERN; this site is built with Next.js (React), so update one or the other
