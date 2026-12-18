import { Reveal } from "@/components/animations/Reveal";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "light" | "accent";
  align?: "center" | "start";
};

/** Splits the title so its last word can sit on a black handwritten "sticker". */
function splitTitle(title: string) {
  const clean = title.trim().replace(/[.。]$/, "");
  const index = clean.lastIndexOf(" ");
  if (index === -1) return { head: "", tail: clean };
  return { head: clean.slice(0, index), tail: clean.slice(index + 1) };
}

export function SectionHeader({ eyebrow, title, description, tone = "light", align = "center" }: SectionHeaderProps) {
  const { head, tail } = splitTitle(title);
  const centered = align === "center";

  return (
    <Reveal className={`mb-12 max-w-4xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className={`text-xs font-semibold uppercase tracking-[0.3em] ${tone === "accent" ? "text-ink/70" : "text-ink/55"}`}>
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-extrabold uppercase leading-[1.25] tracking-[0.04em] text-ink sm:text-4xl lg:text-[2.75rem]">
        {head}{" "}
        <span className={`sticker mt-1 ${tone === "accent" ? "" : "text-accent"}`}>{tail}</span>
      </h2>
      {description ? (
        <p className={`mt-6 text-base leading-8 text-ink/75 sm:text-lg ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
