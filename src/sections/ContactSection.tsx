"use client";

import { FormEvent, useState } from "react";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Wave } from "@/components/Wave";
import { Reveal } from "@/components/animations/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";
import { profile } from "@/data/profile";

const links = [
  { label: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: Phone },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "GitHub", href: profile.github, icon: Github }
];

const fieldClass =
  "rounded-lg border-2 border-ink bg-white px-4 text-ink outline-none transition placeholder:text-ink/35 focus:shadow-[4px_4px_0_0_#111111]";

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { dict } = usePortfolio();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const subject = String(form.get("subject") || "Portfolio contact").trim();
    const message = String(form.get("message") || "").trim();

    setIsSubmitting(true);
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message })
      });

      if (!response.ok) {
        throw new Error("Contact request failed");
      }

      formElement.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="bg-accent">
      <Wave background="#ffffff" fill="#4fc3f7" />
      <Container className="pb-20 pt-10 sm:pb-24">
        <SectionHeader
          tone="accent"
          eyebrow={dict.contactSection.eyebrow}
          title={dict.contactSection.title}
          description={dict.contactSection.description}
        />
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <aside className="grid gap-4">
              <h3 className="marker text-3xl text-ink">{profile.name}</h3>
              <p className="-mt-2 text-sm font-semibold text-ink/75">{dict.role}</p>
              {links.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="group flex items-center gap-4 text-[15px] font-semibold text-ink"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-accent transition group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="truncate group-hover:underline">{label}</span>
                </a>
              ))}
              <div className="flex items-center gap-4 text-[15px] font-semibold text-ink">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-accent">
                  <MapPin className="h-5 w-5" />
                </span>
                <span>{dict.hero.location}</span>
              </div>
            </aside>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={handleSubmit} className="grid gap-4 rounded-2xl border-2 border-ink bg-white p-6 shadow-pop sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold text-ink">
                  {dict.contactSection.name}
                  <input name="name" required className={`h-12 ${fieldClass}`} placeholder={dict.contactSection.namePlaceholder} />
                </label>
                <label className="grid gap-2 text-sm font-bold text-ink">
                  {dict.contactSection.email}
                  <input name="email" type="email" required className={`h-12 ${fieldClass}`} placeholder={dict.contactSection.emailPlaceholder} />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-bold text-ink">
                {dict.contactSection.subject}
                <input name="subject" required className={`h-12 ${fieldClass}`} placeholder={dict.contactSection.subjectPlaceholder} />
              </label>
              <label className="grid gap-2 text-sm font-bold text-ink">
                {dict.contactSection.message}
                <textarea name="message" required rows={6} className={`resize-none py-3 ${fieldClass}`} placeholder={dict.contactSection.messagePlaceholder} />
              </label>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-ink px-8 text-sm font-bold tracking-[0.12em] text-white transition hover:-translate-y-0.5 hover:text-accent disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
              >
                <Send className="h-4 w-4" />
                {isSubmitting ? dict.contactSection.sending : dict.contactSection.send}
              </button>
              {status !== "idle" ? (
                <p className={`text-sm font-semibold ${status === "error" ? "text-red-600" : "text-ink"}`}>
                  {status === "sending"
                    ? dict.contactSection.sending
                    : status === "success"
                      ? dict.contactSection.sent
                      : dict.contactSection.failed}
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
