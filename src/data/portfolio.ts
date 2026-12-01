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
