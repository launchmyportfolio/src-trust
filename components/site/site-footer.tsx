import { SrcTrustLogo } from "@/components/shared/src-trust-logo";
import { footerLinks } from "@/lib/data";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[#4a4a4d] py-12 text-white">
      <div className="section-shell grid gap-10 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <SrcTrustLogo
            tagline="Social relief. Human dignity. Shared responsibility."
            titleClassName="text-2xl text-white"
            taglineClassName="text-white/60"
          />
          <p className="max-w-2xl text-sm leading-7 text-white/70">
            Built as a scalable digital foundation for a modern charitable trust, including donations, events, gallery,
            volunteer workflows, and an admin dashboard for transparent operations.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {Object.entries(footerLinks).map(([title, items]) => (
            <div key={title}>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white">{title}</p>
              <div className="mt-4 space-y-3">
                {items.map((item) => (
                  <Link
                    key={item}
                    href="/"
                    className="block text-sm text-white/70 transition hover:text-white"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
