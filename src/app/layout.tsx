import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rochdi Fridhi | Développeur Full Stack",
  description:
    "Site professionnel de Rochdi Fridhi, développeur full stack spécialisé en interfaces modernes, backends robustes et produits digitaux maintenables.",
  keywords: ["Rochdi Fridhi", "Développeur Full Stack", "Next.js", "React", "Angular", "NestJS"],
  authors: [{ name: "Rochdi Fridhi" }],
  openGraph: {
    title: "Rochdi Fridhi | Développeur Full Stack",
    description: "Site professionnel, projets web modernes et développement full stack.",
    type: "website",
    locale: "fr_FR"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark">
      <body>{children}</body>
    </html>
  );
}
