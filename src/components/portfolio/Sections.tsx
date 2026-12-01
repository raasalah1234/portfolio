import {
  Code2, Palette, Braces, LayoutGrid, Smartphone, MonitorSmartphone, Rocket, PenTool, Wrench,
  Settings2, FileCode2, GraduationCap, ExternalLink, Github, ImageIcon, Sparkles, ArrowRight,
} from "lucide-react";
import heroAsset from "@/assets/hero-hijab-developer.png.asset.json";
import { projects, profile } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-soft pt-28 pb-20 lg:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-secondary-foreground shadow-soft">
            <Sparkles className="size-4 text-pink" /> Hi, I'm {profile.name} · {profile.title}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Turning Ideas Into <span className="text-gradient">Beautiful Digital</span> Experiences
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            I'm a passionate Front-End Developer specializing in creating responsive, modern, and user-friendly websites.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-elegant transition-transform hover:-translate-y-1">
              View My Projects <ArrowRight className="size-4" />
            </a>
            <a href="#contact" className="inline-flex items-center rounded-full border-2 border-primary/30 bg-card px-7 py-3.5 font-semibold text-primary transition-colors hover:border-primary hover:bg-secondary">
              Contact Me
            </a>
          </div>
        </div>
        <div className="relative animate-fade-up [animation-delay:200ms]">
          <div className="absolute -inset-6 rounded-[3rem] bg-gradient-primary opacity-20 blur-3xl" aria-hidden />
          <img
            src={heroAsset.url}
            alt="3D illustration of a young Muslim front-end developer wearing a lavender hijab, working at a laptop in a modern workspace"
            width={1024}
            height={1024}
            fetchPriority="high"
            className="relative w-full animate-float rounded-[2.5rem] border border-border bg-card shadow-elegant"
          />
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-4xl px-5">
        <SectionHeading eyebrow="Get to know me" title="About Me" />
        <Reveal className="rounded-3xl border border-border bg-card p-8 text-center shadow-soft sm:p-12">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Hello! I'm Rahma, a Front-End Developer who loves transforming creative ideas into beautiful and functional
            websites. I focus on writing clean code, creating responsive layouts, and delivering smooth user experiences.
            I'm always learning and improving my skills to build better digital experiences.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const skills = [
  { name: "HTML5", icon: Code2, note: "Semantic, accessible markup" },
  { name: "CSS3", icon: Palette, note: "Modern layouts & animations" },
  { name: "JavaScript", icon: Braces, note: "Interactive, dynamic UI" },
  { name: "Bootstrap", icon: LayoutGrid, note: "Fast, consistent components" },
  { name: "Responsive Web Design", icon: Smartphone, note: "Looks great on every screen" },
  { name: "UI Implementation", icon: MonitorSmartphone, note: "Pixel-faithful designs in code" },
];

export function Skills() {
  return (
    <section id="skills" className="bg-secondary/50 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="What I work with" title="My Skills" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <Reveal key={s.name} delay={i * 80}>
              <div className="group flex h-full items-center gap-5 rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elegant">
                <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground transition-transform group-hover:rotate-6">
                  <s.icon className="size-7" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold">{s.name}</h3>
                  <p className="text-sm text-muted-foreground">{s.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const services = [
  { title: "Responsive Website Development", icon: MonitorSmartphone, text: "Websites that adapt flawlessly to desktop, tablet and mobile." },
  { title: "Landing Page Design", icon: Rocket, text: "Focused, attractive landing pages built to convert visitors." },
  { title: "Website UI Development", icon: PenTool, text: "Clean, modern interfaces with smooth interactions." },
  { title: "HTML & CSS Bug Fixing", icon: Wrench, text: "Fixing layout, styling and responsiveness issues quickly." },
  { title: "Website Customization", icon: Settings2, text: "Tailoring existing websites to match your brand and needs." },
  { title: "Converting Designs into HTML/CSS", icon: FileCode2, text: "Turning Figma or image designs into clean, working code." },
];

export function Services() {
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="How I can help" title="My Services" subtitle="Professional front-end services for businesses, startups and individuals." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-elegant">
                <div className="absolute -right-10 -top-10 size-32 rounded-full bg-lavender opacity-60 transition-transform duration-500 group-hover:scale-150" aria-hidden />
                <div className="relative grid size-14 place-items-center rounded-2xl bg-accent text-accent-foreground">
                  <s.icon className="size-7" />
                </div>
                <h3 className="relative mt-6 text-lg font-semibold">{s.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const btn = "inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all";

export function Projects() {
  return (
    <section id="projects" className="bg-secondary/50 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Selected work" title="Web Projects" subtitle="Project previews — screenshots and links will be added as each project goes live." />
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elegant">
                <div className="relative aspect-video overflow-hidden bg-lavender">
                  {p.image ? (
                    <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="grid size-full place-items-center bg-gradient-soft text-center">
                      <div>
                        <ImageIcon className="mx-auto size-10 text-primary/60" />
                        <p className="mt-2 text-sm font-medium text-secondary-foreground">Screenshot placeholder</p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-muted-foreground">{p.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <li key={t} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">{t}</li>
                    ))}
                  </ul>
                  <div className="mt-6 flex gap-3 pt-2 [margin-top:auto]">
                    {p.liveUrl ? (
                      <a href={p.liveUrl} target="_blank" rel="noreferrer" className={`${btn} bg-gradient-primary text-primary-foreground hover:shadow-elegant`}>
                        <ExternalLink className="size-4" /> Live Demo
                      </a>
                    ) : (
                      <span aria-disabled className={`${btn} cursor-not-allowed bg-muted text-muted-foreground`} title="Live demo coming soon">
                        <ExternalLink className="size-4" /> Live Demo · Soon
                      </span>
                    )}
                    {p.githubUrl ? (
                      <a href={p.githubUrl} target="_blank" rel="noreferrer" className={`${btn} border-2 border-primary/30 text-primary hover:bg-secondary`}>
                        <Github className="size-4" /> GitHub
                      </a>
                    ) : (
                      <span aria-disabled className={`${btn} cursor-not-allowed border-2 border-border text-muted-foreground`} title="Repository coming soon">
                        <Github className="size-4" /> GitHub · Soon
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="py-24">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading eyebrow="My journey" title="Education" />
        <Reveal>
          <div className="relative flex flex-col gap-6 rounded-3xl border border-border bg-card p-8 shadow-soft sm:flex-row sm:items-center">
            <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant">
              <GraduationCap className="size-8" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-xl font-semibold">Computer and Information Technology</h3>
              <p className="mt-1 font-medium text-primary">EELU</p>
              <p className="text-muted-foreground">Bachelor's Degree, IT</p>
            </div>
            <span className="self-start rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground sm:self-center">2023 – 2026</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
