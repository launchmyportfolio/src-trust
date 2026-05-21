import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { stats } from "@/lib/data";

export function StatsSection() {
  return (
    <section id="impact" className="section-shell py-20 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.65fr_1fr] lg:items-end">
        <FadeIn>
          <SectionHeading
            eyebrow="Measured Impact"
            title="Every number here stands for people served, promises kept, and work carried through."
            copy="Instead of flashy dashboards, this section now reads more like a calm impact snapshot with clearer hierarchy and softer visual framing."
          />
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <FadeIn key={stat.label} delay={index * 0.08}>
              <div className="paper-card p-7">
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-500">
                  {stat.label}
                </p>
                <p className="mt-4 text-4xl font-semibold text-ink">{stat.value}</p>
                <p className="mt-3 text-sm leading-6 text-slate-600">{stat.note}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
