import { profile } from "@/data/profile";

export function PersonJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "AI & Full Stack Developer",
    email: profile.email,
    telephone: profile.phone,
    address: profile.location,
    url: profile.website,
    sameAs: [profile.linkedin, profile.github]
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
