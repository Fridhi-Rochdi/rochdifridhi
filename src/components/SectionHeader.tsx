import { Reveal } from "@/components/animations/Reveal";

export function SectionHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <Reveal className="mb-10 max-w-3xl">
      <div className="mb-4 inline-flex border-l-2 border-mint bg-white/[0.04] px-3 py-2 font-mono text-xs uppercase text-white/55">
        <span className="mr-2 text-blue-300">{"//"}</span>
        {eyebrow}
      </div>
      <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">{title}</h2>
      {description ? <p className="mt-5 max-w-2xl text-base leading-7 text-white/55 sm:text-lg">{description}</p> : null}
    </Reveal>
  );
}
