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
    <footer className="border-t border-white/[0.08] bg-[#050609] py-12">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <RochdiLogo />
            <p className="mt-5 max-w-md text-sm leading-6 text-white/48">{dict.footer.description}</p>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase text-white/38">{dict.footer.navigation}</h3>
            <div className="mt-4 grid gap-2 text-sm text-white/58">
              {navLinks.map(([key, href]) => (
                <a key={key} href={href} className="transition hover:text-white">
                  {dict.nav[key]}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase text-white/38">{dict.footer.links}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="grid h-10 w-10 place-items-center border border-white/10 bg-white/[0.035] text-white/58 transition hover:border-white/20 hover:text-white"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.08] pt-6 font-mono text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {profile.name}. {dict.footer.rights}
          </span>
          <span>{dict.footer.builtWith}</span>
        </div>
      </Container>
    </footer>
  );
}
