import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero, About, Skills, Services, Projects, Education } from "@/components/portfolio/Sections";
import { Presentations, Teaching } from "@/components/portfolio/Extras";
import { Contact, Footer } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rahma S. — Front-End Developer | Responsive Websites" },
      { name: "description", content: "Front-End Developer building responsive, modern and user-friendly websites with HTML5, CSS3, JavaScript and Bootstrap." },
      { property: "og:title", content: "Rahma S. — Front-End Developer" },
      { property: "og:description", content: "Turning ideas into beautiful digital experiences. Responsive websites, landing pages and UI development." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <Presentations />
        <Teaching />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
