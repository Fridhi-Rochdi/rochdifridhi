"use client";

import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { Container } from "@/components/Container";
import { RochdiLogo } from "@/components/RochdiLogo";
import { usePortfolio } from "@/components/PortfolioProvider";
import { navLinks, profile } from "@/data/profile";

const socialLinks = [
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
  { label: "Phone", href: `tel:${profile.phone.replace(/\s/g, "")}`, icon: Phone }
];

export function Footer() {
  const { dict } = usePortfolio();

  return (
    <footer className="border-t-[3px] border-ink bg-accent py-14 text-center">
      <Container className="flex flex-col items-center">
        <RochdiLogo size="lg" withText={false} />
        <p className="mt-6 max-w-xl text-sm leading-7 text-ink/80">{dict.footer.description}</p>
        <nav className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-bold tracking-[0.1em] text-ink">
          {navLinks.map(([key, href]) => (
            <a key={key} href={href} className="hover:underline">
              {dict.nav[key]}
            </a>
          ))}
        </nav>
        <div className="mt-8 flex gap-3">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="grid h-11 w-11 place-items-center rounded-full bg-ink text-accent transition hover:-translate-y-1"
              aria-label={label}
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
        <p className="mt-10 text-xs font-semibold tracking-[0.1em] text-ink/70">
          © {new Date().getFullYear()} {profile.name}. {dict.footer.rights}
        </p>
      </Container>
    </footer>
  );
}
