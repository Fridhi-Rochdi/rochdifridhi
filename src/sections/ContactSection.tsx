"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";
import { profile } from "@/data/profile";

const links = [
  { label: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: Phone },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "GitHub", href: profile.github, icon: Github }
];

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
    <section id="contact" className="relative overflow-hidden py-20 sm:py-24">
      <div className="site-grid pointer-events-none absolute inset-0 opacity-35" />
      <Container className="relative z-10">
        <SectionHeader
          eyebrow={dict.contactSection.eyebrow}
          title={dict.contactSection.title}
          description={dict.contactSection.description}
        />
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <aside className="h-full border border-white/[0.08] bg-[#0d1016] p-6">
              <div className="mb-7 flex items-center gap-3 border-b border-white/[0.08] pb-6">
                <span className="grid h-12 w-12 place-items-center bg-white text-sm font-black text-black">R</span>
                <div>
                  <h3 className="text-xl font-semibold text-white">{profile.name}</h3>
                  <p className="mt-1 text-sm text-white/45">{dict.role}</p>
                </div>
              </div>
              <div className="grid gap-3">
                {links.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center justify-between gap-3 border border-white/[0.08] bg-white/[0.035] px-4 py-3 text-sm text-white/58 transition hover:border-white/18 hover:text-white"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Icon className="h-4 w-4 shrink-0 text-mint" />
                      <span className="truncate">{label}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-white/30" />
                  </a>
                ))}
                <div className="flex items-center gap-3 border border-white/[0.08] bg-white/[0.035] px-4 py-3 text-sm text-white/58">
                  <MapPin className="h-4 w-4 shrink-0 text-mint" />
                  <span>{dict.hero.location}</span>
                </div>
              </div>
            </aside>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={handleSubmit} className="grid gap-4 border border-white/[0.08] bg-[#0b0e13]/90 p-5 backdrop-blur sm:p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm text-white/58">
                  {dict.contactSection.name}
                  <input name="name" required className="h-12 border border-white/10 bg-white/[0.04] px-4 text-white outline-none transition placeholder:text-white/25 focus:border-blue-400" placeholder={dict.contactSection.namePlaceholder} />
                </label>
                <label className="grid gap-2 text-sm text-white/58">
                  {dict.contactSection.email}
                  <input name="email" type="email" required className="h-12 border border-white/10 bg-white/[0.04] px-4 text-white outline-none transition placeholder:text-white/25 focus:border-blue-400" placeholder={dict.contactSection.emailPlaceholder} />
                </label>
              </div>
              <label className="grid gap-2 text-sm text-white/58">
                {dict.contactSection.subject}
                <input name="subject" required className="h-12 border border-white/10 bg-white/[0.04] px-4 text-white outline-none transition placeholder:text-white/25 focus:border-blue-400" placeholder={dict.contactSection.subjectPlaceholder} />
              </label>
              <label className="grid gap-2 text-sm text-white/58">
                {dict.contactSection.message}
                <textarea name="message" required rows={6} className="resize-none border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-white/25 focus:border-blue-400" placeholder={dict.contactSection.messagePlaceholder} />
              </label>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-blue-500 px-6 font-mono text-xs font-semibold uppercase text-white transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
              >
                <Send className="h-4 w-4" />
                {isSubmitting ? dict.contactSection.sending : dict.contactSection.send}
              </button>
              {status !== "idle" ? (
                <p className={`font-mono text-xs ${status === "error" ? "text-red-300" : "text-mint"}`}>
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
