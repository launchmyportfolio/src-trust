"use client";

import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { gallery } from "@/lib/data";
import { PlayCircle, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeItem = activeIndex !== null ? gallery[activeIndex] : null;

  return (
    <section id="gallery" className="section-shell py-20 lg:py-24">
      <div className="space-y-10">
        <FadeIn>
          <SectionHeading
            eyebrow="Gallery"
            title="Moments from the field, shown through a cleaner and more image-first layout."
            copy="The photo treatment stays prominent, while borders, typography, and spacing now sit closer to the warm editorial tone of the reference site."
          />
        </FadeIn>

        <div className="columns-1 gap-5 space-y-5 md:columns-2 xl:columns-3">
          {gallery.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.05} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative w-full overflow-hidden rounded-[30px] border border-[#e4ddd6] bg-white text-left shadow-soft"
              >
                <div className={`relative ${index % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                  <Image src={item.image} alt={item.title} fill loading="lazy" className="object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
                  {item.type === "video" && (
                    <div className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/85 text-ink shadow-lg">
                      <PlayCircle className="h-6 w-6" />
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <p className="text-xs uppercase tracking-[0.28em] text-[#ffd596]">{item.tag}</p>
                    <p className="mt-2 text-2xl font-semibold">{item.title}</p>
                  </div>
                </div>
              </button>
            </FadeIn>
          ))}
        </div>
      </div>

      {activeItem && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-5xl overflow-hidden rounded-[32px] bg-black">
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[16/10]">
              <Image src={activeItem.image} alt={activeItem.title} fill className="object-cover" />
            </div>
            <div className="space-y-2 p-6 text-white">
              <p className="text-xs uppercase tracking-[0.28em] text-[#ffd596]">{activeItem.tag}</p>
              <p className="text-3xl font-semibold">{activeItem.title}</p>
              <p className="text-sm text-white/75">
                {activeItem.type === "video"
                  ? "This card is ready to connect to hosted video assets from Cloudinary or S3."
                  : "This lightbox is ready for larger image albums and event-based gallery experiences."}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
