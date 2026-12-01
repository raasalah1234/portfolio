// Edit this file to update the portfolio content.
// PLACEHOLDER values are marked — replace them with your real links and screenshots.

export const profile = {
  name: "Rahma S.",
  title: "Front-End Developer",
  // PLACEHOLDER: replace with your real contact links
  email: "your.email@example.com",
  linkedin: "https://www.linkedin.com/in/your-profile",
  github: "https://github.com/your-username",
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  /** Screenshot URL. Leave empty to show the "screenshot coming soon" placeholder. */
  image: string;
  /** PLACEHOLDER: leave empty until the project is live; the button will show "Coming soon". */
  liveUrl: string;
  githubUrl: string;
};

export const projects: Project[] = [
  {
    title: "E-Commerce Website",
    description: "A modern responsive online shopping website.",
    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    image: "",
    liveUrl: "",
    githubUrl: "",
  },
  {
    title: "Admin Dashboard",
    description: "A clean dashboard interface with interactive elements.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    image: "",
    liveUrl: "",
    githubUrl: "",
  },
  {
    title: "Restaurant Landing Page",
    description: "An attractive and responsive landing page for a restaurant.",
    tech: ["HTML5", "CSS3", "Bootstrap"],
    image: "",
    liveUrl: "",
    githubUrl: "",
  },
  {
    title: "Personal Portfolio",
    description: "A modern personal portfolio website.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    image: "",
    liveUrl: "",
    githubUrl: "",
  },
];

// ---------- Presentations ----------
// PLACEHOLDER cards: replace title, description and image with your real slide decks.
export type Presentation = {
  title: string;
  category: string;
  description: string;
  /** Cover/slide image URL. Leave empty to show the placeholder. */
  image: string;
  /** Link to view the deck (Google Slides, PDF, etc.). Leave empty → "Soon". */
  viewUrl: string;
};

export const presentationServices = [
  { title: "Professional Presentations", description: "Polished PowerPoint decks with clear structure and consistent styling." },
  { title: "Educational Presentations", description: "Lesson slides that break topics into easy, visual steps." },
  { title: "Business Presentations", description: "Pitch, report and proposal slides that keep the message focused." },
  { title: "Creative Slide Design", description: "Organized, eye-catching layouts, icons and color systems." },
];

export const presentations: Presentation[] = [
  { title: "Presentation title", category: "Educational", description: "Add a short description of this deck.", image: "", viewUrl: "" },
  { title: "Presentation title", category: "Business", description: "Add a short description of this deck.", image: "", viewUrl: "" },
  { title: "Presentation title", category: "Creative", description: "Add a short description of this deck.", image: "", viewUrl: "" },
];

// ---------- Teaching ----------
export const teachingTopics = [
  { title: "HTML Basics", description: "Page structure, tags and semantic markup." },
  { title: "CSS Fundamentals", description: "Selectors, colors, layout, Flexbox and responsive basics." },
  { title: "JavaScript Basics", description: "Variables, functions, events and simple interactivity." },
  { title: "Beginner-Friendly Explanations", description: "Concepts explained step by step, without jargon." },
];

// PLACEHOLDER cards: replace with your real tutorials or materials.
export type TeachingMaterial = {
  title: string;
  topic: string;
  description: string;
  image: string;
  url: string;
};

export const teachingMaterials: TeachingMaterial[] = [
  { title: "Material title", topic: "HTML", description: "Add a short description of this tutorial or material.", image: "", url: "" },
  { title: "Material title", topic: "CSS", description: "Add a short description of this tutorial or material.", image: "", url: "" },
  { title: "Material title", topic: "JavaScript", description: "Add a short description of this tutorial or material.", image: "", url: "" },
];
