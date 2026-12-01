import { useState, type FormEvent } from "react";
import { Mail, Linkedin, Github, Send, AlertCircle } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./Reveal";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

export function validateContact(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.subject.trim().length < 3) e.subject = "Please add a subject.";
  if (f.message.trim().length < 10) e.message = "Your message should be at least 10 characters.";
  return e;
}

export const contactLinks = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "LinkedIn", value: "LinkedIn profile", href: profile.linkedin, icon: Linkedin },
  { label: "GitHub", value: "GitHub profile", href: profile.github, icon: Github },
];

const input = "w-full rounded-2xl border border-input bg-background px-4 py-3 text-foreground outline-hidden transition-shadow placeholder:text-muted-foreground/70 focus:border-primary focus:ring-3 focus:ring-ring/30";

export function Contact() {
  const [fields, setFields] = useState<Fields>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "not-connected">("idle");

  const set = (k: keyof Fields) => (v: string) => setFields((f) => ({ ...f, [k]: v }));

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validateContact(fields);
    setErrors(e);
    if (Object.keys(e).length > 0) {
      setStatus("idle");
      return;
    }
    // No email service is connected yet, so the message is NOT sent. Be honest about it.
    setStatus("not-connected");
  };

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(fields.subject)}&body=${encodeURIComponent(`${fields.message}\n\n— ${fields.name} (${fields.email})`)}`;

  const field = (k: keyof Fields, label: string, type = "text") => (
    <div>
      <label htmlFor={k} className="mb-2 block text-sm font-medium">{label}</label>
      {k === "message" ? (
        <textarea id={k} rows={5} value={fields[k]} onChange={(e) => set(k)(e.target.value)} className={input} aria-invalid={!!errors[k]} aria-describedby={`${k}-err`} />
      ) : (
        <input id={k} type={type} value={fields[k]} onChange={(e) => set(k)(e.target.value)} className={input} aria-invalid={!!errors[k]} aria-describedby={`${k}-err`} />
      )}
      {errors[k] && <p id={`${k}-err`} className="mt-1.5 text-sm text-destructive">{errors[k]}</p>}
    </div>
  );

  return (
    <section id="contact" className="bg-secondary/50 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Let's work together" title="Contact Me" subtitle="Have a project in mind? I'd love to hear about it." />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <Reveal className="space-y-4">
            {contactLinks.map((c) => (
              <a key={c.label} href={c.href} target={c.label === "Email" ? undefined : "_blank"} rel="noreferrer" className="flex items-center gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-elegant">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground"><c.icon className="size-5" /></span>
                <span className="min-w-0">
                  <span className="block text-sm text-muted-foreground">{c.label}</span>
                  <span className="block truncate font-semibold">{c.value}</span>
                </span>
              </a>
            ))}
          </Reveal>
          <Reveal delay={100}>
            <form noValidate onSubmit={onSubmit} className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                {field("name", "Name")}
                {field("email", "Email", "email")}
              </div>
              {field("subject", "Subject")}
              {field("message", "Message")}
              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-elegant transition-transform hover:-translate-y-0.5 sm:w-auto">
                <Send className="size-4" /> Send Message
              </button>
              {status === "not-connected" && (
                <div role="status" className="flex gap-3 rounded-2xl border border-pink/40 bg-accent p-4 text-sm text-accent-foreground">
                  <AlertCircle className="mt-0.5 size-5 shrink-0" />
                  <p>
                    Your message looks great, but online sending isn't set up yet, so it has <strong>not</strong> been sent.{" "}
                    <a href={mailto} className="font-semibold underline underline-offset-2">Open it in your email app</a> to send it directly.
                  </p>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="text-lg font-bold"><span className="text-gradient">{profile.name}</span></p>
          <p className="text-sm text-muted-foreground">{profile.title}</p>
        </div>
        <div className="flex gap-3">
          {contactLinks.map((c) => (
            <a key={c.label} href={c.href} aria-label={c.label} target={c.label === "Email" ? undefined : "_blank"} rel="noreferrer" className="grid size-10 place-items-center rounded-full bg-secondary text-secondary-foreground transition-all hover:-translate-y-0.5 hover:bg-gradient-primary hover:text-primary-foreground">
              <c.icon className="size-4" />
            </a>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
