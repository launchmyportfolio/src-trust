import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { team } from "@/lib/data";

export function AboutSection() {
  return (
    <section id="about" className="bg-[#f7f3ef] py-20 lg:py-24">
      <div className="section-shell grid gap-12 xl:grid-cols-[0.92fr_1.08fr]">
        <FadeIn className="space-y-8">
          <SectionHeading
            eyebrow="About SRC-Trust"
            title="A people-first trust built around education, care, and long-term community confidence."
            copy="The reference site feels grounded and sincere. This section follows that lead with simpler surfaces, quieter colors, and clearer storytelling about why SRC-Trust exists."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Mission", "Deliver direct support with dignity while strengthening local systems for lasting welfare."],
              ["Vision", "A future where every family can access nutrition, learning, healthcare, and community safety."],
              ["History", "Started as a neighborhood service initiative and grew into a structured trust serving rural and urban communities."],
              ["Core Values", "Compassion, transparency, urgency, collaboration, and accountable impact in every program."]
            ].map(([label, copy]) => (
              <div key={label} className="paper-card p-6">
                <p className="text-2xl font-semibold">{label}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{copy}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="grid gap-4 lg:grid-cols-3">
            {team.map((member, index) => (
              <div
                key={member.name}
                className={`rounded-[30px] border p-6 shadow-soft ${
                  index === 0
                    ? "border-transparent bg-ink text-white"
                    : "border-[#e4ddd6] bg-white"
                }`}
              >
                <p className="text-xs uppercase tracking-[0.28em] text-sun">{member.role}</p>
                <p className="mt-4 text-3xl font-semibold">{member.name}</p>
                <p className={`mt-4 text-sm leading-7 ${index === 0 ? "text-white/78" : "text-slate-600"}`}>
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
