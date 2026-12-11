"use client";

import Reveal from "@/components/Reveal";
import StoryGallery, { type StoryGalleryImage } from "@/components/StoryGallery";

export default function StorySection({ images }: { images: StoryGalleryImage[] }) {
  return (
    <section id="story" className="relative pt-28 md:pt-36">
      <div className="section-pad bg-cream pb-12 md:pb-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-5">
            <p className="text-[11px] tracking-[0.22em] text-muted uppercase">
              Our Story
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.1] tracking-tight text-ink">
              Rasa began with a simple dream to share the warmth of home through food.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col justify-end space-y-5 md:col-span-6 md:col-start-7">
            <p className="text-[15px] leading-relaxed text-ink-soft md:text-base">
              Born from a mother&apos;s love for cooking, creating, and bringing people
              together, Rasa is a space where every dish carries a little comfort
              and every visit feels personal.
            </p>
            <p className="text-[15px] leading-relaxed text-ink-soft md:text-base">
              More than just a cafe, it&apos;s made for every part of your day — whether
              you&apos;re catching up with friends, getting some work done, lingering
              over a quiet coffee, or simply taking a break.
            </p>
            <p className="text-[15px] leading-relaxed font-medium text-ink md:text-base">
              Good food, comforting flavours, warm conversations, and a space
              you&apos;ll want to return to — that&apos;s what Rasa is all about.
            </p>
          </Reveal>
        </div>
      </div>

      {images.length > 0 && (
        <div className="pb-10 md:pb-16">
          <StoryGallery images={images} />
        </div>
      )}
    </section>
  );
}
