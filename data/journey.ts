export const education = [
  {
    period: "Jul 2024 – Dec 2027",
    badge: "Expected",
    title: "BSc (Hons) in Computer Science and Software Engineering",
    place: "SLIIT City University, Kollupitiya, Sri Lanka",
    note: "Currently reading. Final year project: a smart web-based AI system.",
  },
  {
    period: "2022",
    badge: "",
    title: "G.C.E. Advanced Level, Physical Science",
    place: "D.S. Senanayake College, Colombo 07",
    note: "",
  },
];

export type Activity = { icon: "sparkles" | "shield" | "pen" | "trophy"; title: string; org: string; note: string };

export const leadership: Activity[] = [
  {
    icon: "sparkles",
    title: "5S Leader",
    org: "D.S. Senanayake College",
    note: "Led cleanliness, organization and productivity initiatives.",
  },
  {
    icon: "shield",
    title: "School Prefect",
    org: "D.S. Senanayake College",
    note: "Supported school operations and student coordination.",
  },
  {
    icon: "pen",
    title: "Editor, Tamil Literature Association",
    org: "D.S. Senanayake College",
    note: "Also a member of the Leo Club.",
  },
  {
    icon: "trophy",
    title: "2nd Place, Kalai Vizha",
    org: "All-Island Cultural Event · 2016",
    note: "Placed second at the all-island cultural competition.",
  },
];

/** level is on a 5-step scale used only for the dot indicator. */
export const languages = [
  { name: "English", level: "Professional working proficiency", score: 4 },
  { name: "Tamil", level: "Native", score: 5 },
  { name: "Sinhala", level: "Intermediate", score: 3 },
];
