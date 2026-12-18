import type { Metadata } from "next";
import { Montserrat, Permanent_Marker } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap"
});

const marker = Permanent_Marker({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marker",
  display: "swap"
});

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
    <html lang="en" className={`${montserrat.variable} ${marker.variable}`}>
      <body>{children}</body>
    </html>
  );
}
