import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { activities } from "@/lib/data";

export function ActivitiesSection() {
  return (
    <section id="programs" className="section-shell py-20 lg:py-24">
      <div className="space-y-10">
        <FadeIn>
          <SectionHeading
            eyebrow="What We Do"
            title="Programs designed to respond to urgent needs while building steadier futures."
            copy="The content stays the same, but the cards now feel lighter and more grounded so the page reads closer to a mission-led trust website than a tech landing page."
          />
        </FadeIn>

        <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {activities.map((activity, index) => (
            <FadeIn key={activity.title} delay={index * 0.05}>
              <div className="group rounded-[32px] border border-[#e4ddd6] bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-sun/40">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f7f3ef] text-sun transition group-hover:scale-105">
                  <activity.icon className="h-6 w-6" />
                </div>
                <p className="mt-6 text-3xl font-semibold">{activity.title}</p>
                <p className="mt-4 text-sm leading-7 text-slate-600">{activity.description}</p>
                <div className="mt-6 inline-flex rounded-full bg-[#f1eeea] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-700">
                  {activity.impact}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
