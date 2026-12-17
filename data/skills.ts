export type SkillGroup = {
  id: "languages" | "frameworks" | "databases" | "concepts" | "tools";
  title: string;
  items: string[];
};

/** Straight from the CV's Technical Skills section. */
export const skillGroups: SkillGroup[] = [
  { id: "languages", title: "Languages", items: ["JavaScript (ES6+)", "Java", "PHP", "SQL", "HTML5", "CSS3"] },
  {
    id: "frameworks",
    title: "Frameworks & Libraries",
    items: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "Bootstrap", "jQuery", "Volley"],
  },
  { id: "databases", title: "Databases", items: ["MongoDB", "MySQL"] },
  {
    id: "concepts",
    title: "Concepts",
    items: [
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "Event-Driven Programming",
      "REST API Design & Integration",
      "JWT Authentication",
      "AJAX / JSON",
      "UML (Use Case, Class, ER)",
      "Requirements Analysis",
    ],
  },
  {
    id: "tools",
    title: "Tools",
    items: ["Git / GitHub", "VS Code", "Android Studio", "Figma", "Canva", "phpMyAdmin", "WAMP Server", "Power BI"],
  },
];

/** The two scrolling marquee rows. */
export const marqueeRows = [
  ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "Java", "PHP", "MySQL"],
  ["Tailwind CSS", "Figma", "Android Studio", "Git / GitHub", "Bootstrap", "jQuery", "Power BI", "Canva"],
];
