import { Presentation as PresIcon, BookOpen, Briefcase, Layers, FileCode2, Palette, Braces, Lightbulb, ImageIcon, ExternalLink } from "lucide-react";
import { presentationServices, presentations, teachingTopics, teachingMaterials } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

const btn = "inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all";

function FeatureGrid({ items, icons }: { items: { title: string; description: string }[]; icons: typeof PresIcon[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => {
        const Icon = icons[i % icons.length];
        return (
          <Reveal key={s.title} delay={i * 80}>
            <div className="h-full rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant">
              <div className="grid size-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-elegant">
                <Icon className="size-6" />
              </div>
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

function WorkCard({ title, tag, description, image, url, linkLabel }: { title: string; tag: string; description: string; image: string; url: string; linkLabel: string }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elegant">
      <div className="relative aspect-video overflow-hidden bg-lavender">
        {image ? (
          <img src={image} alt={`${title} preview`} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="grid size-full place-items-center bg-gradient-soft text-center">
            <div>
              <ImageIcon className="mx-auto size-10 text-primary/60" />
              <p className="mt-2 text-sm font-medium text-secondary-foreground">Image placeholder</p>
            </div>
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold text-primary shadow-soft">{tag}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-2 flex-1 text-muted-foreground">{description}</p>
        <div className="mt-5">
          {url ? (
            <a href={url} target="_blank" rel="noreferrer" className={`${btn} bg-gradient-primary text-primary-foreground hover:shadow-elegant`}>
              <ExternalLink className="size-4" /> {linkLabel}
            </a>
          ) : (
            <span aria-disabled className={`${btn} cursor-not-allowed bg-muted text-muted-foreground`}>
              <ExternalLink className="size-4" /> {linkLabel} · Soon
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function Presentations() {
  return (
    <section id="presentations" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Additional skill" title="PowerPoint & Presentation Design" subtitle="Clear, organized slides for classrooms, businesses and creative ideas." />
        <FeatureGrid items={presentationServices} icons={[PresIcon, BookOpen, Briefcase, Layers]} />
        <h3 className="mt-16 mb-8 text-center text-2xl font-bold">Presentation Samples</h3>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {presentations.map((p, i) => (
            <Reveal key={i} delay={i * 100}>
              <WorkCard title={p.title} tag={p.category} description={p.description} image={p.image} url={p.viewUrl} linkLabel="View Slides" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Teaching() {
  return (
    <section id="teaching" className="bg-secondary/50 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Additional skill" title="Programming Education" subtitle="Beginner-friendly explanations of the web's core languages." />
        <FeatureGrid items={teachingTopics} icons={[FileCode2, Palette, Braces, Lightbulb]} />
        <h3 className="mt-16 mb-8 text-center text-2xl font-bold">Educational Materials & Tutorials</h3>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {teachingMaterials.map((m, i) => (
            <Reveal key={i} delay={i * 100}>
              <WorkCard title={m.title} tag={m.topic} description={m.description} image={m.image} url={m.url} linkLabel="Open Material" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
