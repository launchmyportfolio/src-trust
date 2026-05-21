import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { events } from "@/lib/data";
import { MapPin, MoveRight } from "lucide-react";
import Image from "next/image";

export function EventsSection() {
  return (
    <section id="events" className="bg-[#f7f3ef] py-20 lg:py-24">
      <div className="section-shell space-y-10">
        <FadeIn>
          <SectionHeading
            eyebrow="Recent Events & Updates"
            title="Stories from recent work, shared with more warmth and less dashboard styling."
            copy="This section now keeps imagery strong and the surrounding interface quieter, which pulls it closer to the reference tone."
          />
        </FadeIn>

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <FadeIn>
            <div className="paper-card p-6">
              <div className="space-y-8">
                {events.map((event, index) => (
                  <div key={event.title} className="grid gap-4 border-b border-[#ece6df] pb-8 last:border-none last:pb-0 md:grid-cols-[auto_1fr]">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 h-3 w-3 rounded-full bg-sun" />
                      <div className="min-w-[110px] text-sm font-semibold text-slate-500">{event.date}</div>
                    </div>
                    <div className="space-y-3">
                      <div className="inline-flex rounded-full bg-[#f1eeea] px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-slate-700">
                        {event.category}
                      </div>
                      <p className="text-3xl font-semibold">{event.title}</p>
                      <p className="flex items-center gap-2 text-sm text-slate-500">
                        <MapPin className="h-4 w-4" />
                        {event.location}
                      </p>
                      <p className="text-sm leading-7 text-slate-600">{event.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div className="grid gap-5 md:grid-cols-2">
              {events.map((event) => (
                <article
                  key={event.title}
                  className="overflow-hidden rounded-[30px] border border-[#e4ddd6] bg-white shadow-soft"
                >
                  <div className="relative aspect-[4/3]">
                    <Image src={event.image} alt={event.title} fill className="object-cover" />
                  </div>
                  <div className="space-y-3 p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sun">
                      {event.date}
                    </p>
                    <p className="text-2xl font-semibold">{event.title}</p>
                    <p className="text-sm leading-7 text-slate-600">{event.summary}</p>
                    <button className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                      View full story
                      <MoveRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
