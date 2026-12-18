"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { Reveal } from "@/components/animations/Reveal";
import { usePortfolio } from "@/components/PortfolioProvider";
import { profile } from "@/data/profile";

const tilts = ["-rotate-2", "rotate-1 md:-translate-y-6", "-rotate-1"];

export function GallerySection() {
  const { dict } = usePortfolio();
  const { eyebrow, title, description, alts, posterAlt, posterCaption } = dict.gallerySection;

  return (
    <section id="gallery" className="overflow-hidden bg-white py-16 sm:py-24">
      <Container>
        <SectionHeader eyebrow={eyebrow} title={title} description={description} />
        <div className="grid gap-10 sm:grid-cols-3 sm:gap-6 lg:gap-10">
          {profile.gallery.map((src, index) => (
            <Reveal key={src} delay={index * 0.08}>
              <motion.figure
                className={`relative mx-auto aspect-[9/16] w-full max-w-[320px] overflow-hidden rounded-2xl border-[3px] border-ink bg-ink shadow-pop ${tilts[index]}`}
                whileHover={{ rotate: 0, y: -8, boxShadow: "10px 10px 0 0 #4fc3f7" }}
                transition={{ duration: 0.25 }}
              >
                <Image
                  src={src}
                  alt={alts[index]}
                  fill
                  sizes="(min-width: 640px) 33vw, 90vw"
                  className="object-cover"
                />
              </motion.figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 flex flex-col items-center">
          <motion.figure
            className="relative w-full max-w-[460px] rotate-1"
            whileHover={{ rotate: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <div className="relative aspect-[1122/1402] overflow-hidden rounded-2xl border-[3px] border-ink bg-ink shadow-[10px_10px_0_0_#4fc3f7]">
              <Image src={profile.poster} alt={posterAlt} fill sizes="(min-width: 640px) 460px, 90vw" className="object-cover" />
            </div>
            <figcaption className="mt-8 text-center">
              <span className="sticker text-xl sm:text-2xl">{posterCaption}</span>
            </figcaption>
          </motion.figure>
        </Reveal>
      </Container>
    </section>
  );
}
