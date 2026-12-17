export type Service = {
  id: "web" | "mobile" | "design" | "games";
  title: string;
  description: string;
  tags: string[];
};

/** What I do, built only from what the CV shows I've done. */
export const services: Service[] = [
  {
    id: "web",
    title: "Full-Stack Web Apps",
    description:
      "React front ends on Node.js/Express or PHP back ends, with MongoDB or MySQL, REST APIs, JWT authentication and role-based admin dashboards.",
    tags: ["React", "Node.js", "Express", "MongoDB", "PHP / MySQL"],
  },
  {
    id: "mobile",
    title: "Mobile Apps",
    description:
      "Android apps in Java with Android Studio, pulling live data from REST APIs through Volley, with authentication, scoring and real-time feedback.",
    tags: ["Android Studio", "Java", "Volley", "REST APIs"],
  },
  {
    id: "design",
    title: "UI/UX Design",
    description:
      "Figma first: low- and high-fidelity wireframes and interactive prototypes, checked against user needs, usability and accessibility before build.",
    tags: ["Figma", "Canva", "Prototyping", "Accessibility"],
  },
  {
    id: "games",
    title: "Games & API Integration",
    description:
      "Interactive, event-driven experiences that combine third-party services, like a fish-counting game driven by a game API and live weather data.",
    tags: ["Event-driven", "Third-party APIs", "React", "Leaderboards"],
  },
];
