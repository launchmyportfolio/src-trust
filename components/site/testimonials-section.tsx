import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { testimonials } from "@/lib/data";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 lg:py-24">
      <div className="section-shell space-y-10">
        <FadeIn>
          <SectionHeading
            eyebrow="Volunteer Speak"
            title="Words from donors, volunteers, and beneficiaries should feel personal, not overproduced."
            copy="The reference site presents testimonials very simply, so this section now follows that pattern with readable columns and one strong quote band."
          />
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="editorial-panel px-6 py-8 md:px-8">
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <div key={testimonial.name} className="space-y-4">
                  <p className="text-2xl font-semibold text-ink">{testimonial.name}</p>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sun">{testimonial.role}</p>
                  <p className="text-base leading-8 text-slate-700">{testimonial.quote}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.18}>
          <div className="rounded-[30px] bg-black px-6 py-10 text-center text-white md:px-10">
            <p className="mx-auto max-w-4xl text-3xl font-semibold leading-tight md:text-4xl">
              There is an adult in every child waiting for care, confidence, and the chance to grow.
            </p>
            <p className="mt-4 text-base text-white/70">SRC-Trust</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
