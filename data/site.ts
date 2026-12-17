/**
 * Single source of truth for personal details (taken from the CV dated 17 Dec 2026).
 * Anything left as "" is hidden automatically, so nothing is faked.
 */
export const site = {
  name: "Haisan Thameem",
  firstName: "Haisan",
  lastName: "Thameem",
  initials: "HT",
  role: "Computer Science Undergraduate",
  roleLong: "Computer Science & Software Engineering Undergraduate",
  university: "SLIIT City University",
  location: "Colombo, Sri Lanka",

  title: "Haisan Thameem | Computer Science Undergraduate & Full-Stack Developer",
  description:
    "Portfolio of Haisan Thameem, a Computer Science and Software Engineering undergraduate at SLIIT City University who builds web, mobile and game applications with React, Node.js, Express, MongoDB and PHP/MySQL.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  email: "ahdhaisan@gmail.com",
  // Shown in the Contact section. Set to "" to keep your number off the page.
  phone: "+94 77 357 5002",
  links: {
    linkedin: "https://www.linkedin.com/in/haisan-thameem",
    github: "", // e.g. "https://github.com/your-username"
    figma: "", // e.g. a Figma community profile
  },

  // A public copy of your CV lives in public/resume/. Delete the file to hide every Download CV button.
  cvFile: "Haisan_Thameem_CV.pdf",

  // Set show:false to hide the green availability pill.
  availability: { show: true, label: "Open to internships & entry-level roles" },

  hero: {
    // The big stacked words. Exactly one line should have outline:true (the green outlined word).
    lines: [
      { text: "Design", outline: false },
      { text: "Develop", outline: true },
      { text: "Deliver", outline: false },
    ],
    tagline: ["Web. Mobile.", "Games. AI."],
    intro:
      "Computer Science & Software Engineering undergraduate at SLIIT City University. I design in Figma and build with React, Node.js, Express, MongoDB and PHP/MySQL.",
    note: "Currently building an AI/ML-powered web system as my final year project.",
  },

  about: {
    // Big statement that lights up word by word on scroll. Words wrapped in *asterisks* turn green.
    statement:
      "I'm a Computer Science and Software Engineering undergraduate at SLIIT City University who builds *web, mobile and game applications* with *React, Node.js, Express, MongoDB* and *PHP/MySQL,* from Figma-led UI design to secure, API-driven back ends.",
    paragraphs: [
      "Across 7+ projects I've worked on third-party API integration, secure JWT authentication, data structures and algorithms, and Figma-led UI design.",
      "Right now I'm building an AI/ML-powered web system as my final year project, and I'm looking for an internship or entry-level opportunity where I can apply my skills, learn from experienced professionals and keep growing.",
    ],
  },

  stats: [
    { value: 7, suffix: "+", label: "Projects built" },
    { value: 20, suffix: "+", label: "Technologies & tools" },
    { value: 4, suffix: "", label: "Platforms: web, mobile, desktop & games" },
    { value: 3, suffix: "", label: "Languages spoken" },
  ],
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];
