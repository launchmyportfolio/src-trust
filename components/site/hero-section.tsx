"use client";

import { FadeIn } from "@/components/shared/fade-in";
import { events, gallery } from "@/lib/data";
import { ArrowRight, HeartHandshake } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  const heroPhotos = [
    {
      title: "Community Meal Service",
      image: gallery[0].image,
      tag: "Featured Story"
    },
    {
      title: "Back-to-School Support Week",
      image: events[2].image,
      tag: "Education"
    },
    {
      title: "Senior Care Visit",
      image: gallery[4].image,
      tag: "Care"
    },
    {
      title: "Volunteer Coordination",
      image: gallery[1].image,
      tag: "Volunteer"
    }
  ];

  return (
    <section className="pb-20 pt-8 lg:pb-24 lg:pt-10">
      <div className="section-shell space-y-8 lg:space-y-10">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <FadeIn className="space-y-8 lg:sticky lg:top-28">
            <p className="soft-label text-sun">SRC-Trust</p>

            <div className="space-y-5">
              <h1 className="max-w-2xl text-5xl font-semibold leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-7xl">
                Care that helps children and families step into a stronger future.
              </h1>
              <p className="max-w-xl text-lg leading-8 text-slate-600">
                We support communities through education, nutrition, health access, and dependable follow-through, with
                a warmer, story-led presentation inspired by the reference trust website.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link href="#donate" className="warm-button gap-2">
                Donate Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#d9d1c9] px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-[#f7f3ef]"
              >
                <HeartHandshake className="h-4 w-4" />
                Join as Volunteer
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["Education", "Helping children stay in school with materials, mentoring, and steady support."],
                ["Nutrition", "Meals, ration kits, and relief efforts for families navigating difficult seasons."],
                ["Healthcare", "Camps and outreach that bring preventive care closer to underserved communities."]
              ].map(([title, copy]) => (
                <div key={title} className="paper-card p-5">
                  <p className="text-base font-semibold text-ink">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div className="grid gap-4 sm:grid-cols-2">
              {heroPhotos.map((photo, index) => (
                <article
                  key={photo.title}
                  className={`group relative overflow-hidden rounded-[32px] ${
                    index === 0 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className={`relative overflow-hidden ${index === 0 ? "aspect-[16/9]" : "aspect-[4/5]"}`}>
                    <Image
                      src={photo.image}
                      alt={photo.title}
                      fill
                      priority={index === 0}
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-7">
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/75">
                        {photo.tag}
                      </p>
                      <p
                        className={`mt-2 ${
                          index === 0 ? "max-w-lg text-3xl font-semibold sm:text-4xl" : "text-2xl font-semibold"
                        }`}
                      >
                        {photo.title}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.18}>
          <div className="editorial-panel grid gap-8 px-6 py-8 md:grid-cols-[1fr_1fr_auto] md:px-10 md:py-10">
            <div>
              <p className="max-w-xl text-3xl font-semibold leading-tight text-ink">
                SRC-Trust educates, supports, and stands beside children and families who need consistent opportunity.
              </p>
            </div>
            <div>
              <p className="text-base leading-8 text-slate-600">
                Our programs combine learning support, community care, medical outreach, and volunteer-led action so
                help feels both immediate and lasting. The hero now carries more photos so the page feels closer to the
                visual language of the reference site.
              </p>
            </div>
            <div className="flex items-center md:justify-end">
              <Link href="#donate" className="warm-button min-w-[150px]">
                Donate
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
