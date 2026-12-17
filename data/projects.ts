export type Glyph = "ai" | "fish" | "plane" | "home" | "health" | "records" | "globe" | "layout" | "portfolio";

export type Project = {
  slug: string;
  title: string;
  category: string;
  /** Short context line, e.g. the module or semester (from the CV). */
  context: string;
  /** Shown in the "More projects" list. */
  year: string;
  status?: "In progress";
  summary: string;
  highlights: string[];
  stack: string[];
  glyph: Glyph;
  featured?: boolean;
  /** Optional links. Leave "" and the button is hidden. */
  links?: { live?: string; github?: string; figma?: string; video?: string };
};

/** Everything here comes from the CV. Add links/screenshots as you get them. */
export const projects: Project[] = [
  {
    slug: "smart-web-ai-system",
    title: "Smart Web-Based AI System",
    category: "AI / ML · Web",
    context: "BSc (Hons) CS & SE final year project",
    year: "Final year",
    status: "In progress",
    summary:
      "My final year degree project: a web application with AI and machine-learning components that applies them to a real-world problem.",
    highlights: [
      "Designing and developing a web-based system that applies AI and machine learning to a real-world problem, as my final year degree project.",
      "Responsible for the full project lifecycle: topic selection and approval, scope definition, tool selection, system design and development.",
    ],
    stack: ["Web application", "AI / ML components", "System design"],
    glyph: "ai",
    featured: true,
    links: { live: "", github: "" },
  },
  {
    slug: "fish-range-game",
    title: "Fish Range Game",
    category: "Game · Web",
    context: "Data Structures and Algorithms module",
    year: "DSA module",
    summary:
      "An ocean-themed fish-counting game built on the Fish Game API, with a live Weather API that changes the game's visual environment.",
    highlights: [
      "Built an ocean-themed fish-counting game on the provided Fish Game API, which returns a fish image and its correct count for each round.",
      "Integrated a Weather API as a second external service that changes the game's visual environment.",
      "Implemented login and registration, scoring, lives, timer, bonus treasure chests, multiple rounds and a leaderboard.",
      "Designed high-fidelity desktop screens in Figma before development.",
      "Applied low coupling and high cohesion, event-driven programming and API interoperability; presented the game in a recorded video demonstration for assessment.",
    ],
    stack: ["React.js", "JavaScript", "HTML", "CSS", "Fish Game API", "Weather API", "Figma"],
    glyph: "fish",
    featured: true,
    links: { live: "", github: "", video: "" },
  },
  {
    slug: "ans-travels-and-tours",
    title: "ANS Travels and Tours",
    category: "Full-stack · Web",
    context: "Travel booking platform",
    year: "Full-stack",
    summary:
      "A unified booking platform for flights, hotels, tours, transport and food services, with a role-based admin dashboard.",
    highlights: [
      "Built a unified booking platform covering flights, hotels, tours, transport and food services.",
      "Developed a role-based admin dashboard for managing customers, bookings and revenue.",
      "Implemented JWT authentication and session handling to protect user data end to end.",
      "Designed the interface in Figma before implementation in React and Tailwind CSS.",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Figma"],
    glyph: "plane",
    featured: true,
    links: { live: "", github: "", figma: "" },
  },
  {
    slug: "home-decor-ecommerce",
    title: "Home Décor E\u2011commerce Website", // non-breaking hyphen keeps "E-commerce" together
    category: "E-commerce · Web",
    context: "Year 1, Semester 2 · 2024",
    year: "2024",
    summary:
      "The full shopping journey (browsing, cart, order tracking and accounts) plus an admin dashboard that non-technical users can run.",
    highlights: [
      "Developed the full shopping journey: product browsing, cart, order tracking and account management.",
      "Built an admin dashboard so non-technical users can manage products, users and orders.",
      "Used a modular code structure for maintainability and scalability.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Figma"],
    glyph: "home",
    featured: true,
    links: { live: "", github: "" },
  },
  {
    slug: "healthcare-management-system",
    title: "Healthcare Management System",
    category: "Desktop · Java",
    context: "Year 1, Semester 2 · 2024",
    year: "2024",
    summary:
      "A Java Swing desktop system for patient management, doctor scheduling and pharmacy inventory, with automated alerts and monthly reports.",
    highlights: [
      "Designed and built a desktop system for patient management, doctor scheduling and pharmacy inventory using object-oriented principles.",
      "Modeled the system with UML Use Case, Class and ER diagrams.",
      "Implemented automated low-stock and appointment alerts and monthly reporting.",
    ],
    stack: ["Java", "Java Swing", "OOP", "UML"],
    glyph: "health",
    links: { github: "" },
  },
  {
    slug: "student-record-system",
    title: "Student Record & Management System",
    category: "Web · REST API",
    context: "Year 1, Semester 2 · 2024",
    year: "2024",
    summary:
      "A RESTful back end with a responsive UI for multi-field search and full CRUD, updated asynchronously with AJAX/JSON.",
    highlights: [
      "Delivered a RESTful API backend and responsive UI supporting multi-field search and full CRUD operations.",
      "Used AJAX/JSON for asynchronous updates, removing page-reload-based record handling.",
    ],
    stack: ["HTML", "Bootstrap", "jQuery", "AJAX", "PHP", "JSON", "RESTful API"],
    glyph: "records",
    links: { github: "" },
  },
  {
    slug: "guess-the-country",
    title: "Guess the Country",
    category: "Mobile · Android",
    context: "Year 2, Semester 1 · 2025",
    year: "2025",
    summary:
      "A data-driven Android quiz app powered by the REST Countries API, with authentication, scoring and real-time feedback.",
    highlights: [
      "Built a data-driven Android app integrating the REST Countries API via Volley.",
      "Implemented authentication, scoring and real-time feedback.",
    ],
    stack: ["Android Studio", "Java", "REST Countries API", "Volley"],
    glyph: "globe",
    links: { github: "" },
  },
  {
    slug: "virtual-learning-environment",
    title: "Virtual Learning Environment",
    category: "UI/UX Design",
    context: "Year 2, Semester 1 · 2025",
    year: "2025",
    summary:
      "Low- and high-fidelity wireframes and interactive prototypes for a learning platform, validated against user needs before build.",
    highlights: [
      "Produced low- and high-fidelity wireframes and interactive prototypes, validated against user needs before build.",
      "Applied usability and accessibility principles with iterative feedback.",
    ],
    stack: ["Figma", "Canva"],
    glyph: "layout",
    links: { figma: "" },
  },
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio Website",
    category: "Full-stack · MERN",
    context: "Personal project",
    year: "Now",
    status: "In progress",
    summary: "A full-stack personal portfolio to showcase my projects.",
    highlights: ["Building a full-stack personal portfolio to showcase projects."],
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    glyph: "portfolio",
    links: { live: "", github: "" },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
