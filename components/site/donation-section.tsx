"use client";

import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { donationTiers } from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";
import { CreditCard, QrCode, Repeat2, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function DonationSection() {
  const [frequency, setFrequency] = useState<"one-time" | "monthly">("one-time");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch("/api/donate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...payload,
        frequency
      })
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setMessage("We could not start the donation flow. Please try again.");
      return;
    }

    router.push(`/donate/success?receipt=${data.receiptNumber}`);
  };

  return (
    <section id="donate" className="section-shell py-20 lg:py-24">
      <div className="grid gap-8 xl:grid-cols-[0.88fr_1.12fr]">
        <FadeIn className="space-y-8">
          <SectionHeading
            eyebrow="Donation System"
            title="Giving should feel direct, trustworthy, and connected to visible impact."
            copy="The donation experience keeps its functionality, but now lives inside a quieter layout that matches the warmer public-facing redesign."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: CreditCard,
                title: "Multi-Gateway Ready",
                copy: "Razorpay, Stripe, PayPal, and UPI hooks are structured into the backend for regional and global donors."
              },
              {
                icon: Repeat2,
                title: "Recurring Giving",
                copy: "Monthly supporters can be nurtured through subscription plans, donor notes, and automated acknowledgements."
              },
              {
                icon: ShieldCheck,
                title: "Secure Handling",
                copy: "Payment events, receipts, and reconciliation are designed for secure server-side verification."
              },
              {
                icon: QrCode,
                title: "QR Code Support",
                copy: "A built-in QR donation block lets supporters contribute instantly from phones during campaigns and events."
              }
            ].map((item) => (
              <div key={item.title} className="paper-card p-6">
                <item.icon className="h-6 w-6 text-sun" />
                <p className="mt-4 text-2xl font-semibold">{item.title}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.copy}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="overflow-hidden rounded-[36px] border border-[#ddd5ce] bg-[#f7f3ef] shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e4ddd6] p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sun">
                  Donor Experience
                </p>
                <p className="mt-2 text-3xl font-semibold">Support SRC-Trust today</p>
              </div>
              <div className="inline-flex rounded-full bg-white p-1">
                {(["one-time", "monthly"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFrequency(item)}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-semibold capitalize transition",
                      frequency === item
                        ? "bg-ink text-white"
                        : "text-slate-600"
                    )}
                  >
                    {item.replace("-", " ")}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-6 p-6 lg:grid-cols-[1fr_320px]">
              <div className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  {donationTiers.map((tier) => (
                    <button
                      key={tier.amount}
                      type="button"
                      className="rounded-[26px] border border-[#ddd5ce] bg-white p-5 text-left transition hover:border-sun hover:bg-[#fff8ef]"
                    >
                      <p className="text-xs uppercase tracking-[0.26em] text-slate-500">{tier.label}</p>
                      <p className="mt-3 text-3xl font-semibold">{formatCurrency(tier.amount)}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{tier.impact}</p>
                    </button>
                  ))}
                </div>

                <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
                  <input
                    name="name"
                    type="text"
                    placeholder="Full name"
                    className="rounded-2xl border border-[#ddd5ce] bg-white px-4 py-3 text-sm outline-none transition focus:border-sun"
                  />
                  <input
                    name="email"
                    type="email"
                    placeholder="Email address"
                    className="rounded-2xl border border-[#ddd5ce] bg-white px-4 py-3 text-sm outline-none transition focus:border-sun"
                  />
                  <input
                    name="amount"
                    type="text"
                    placeholder="Donation amount"
                    className="rounded-2xl border border-[#ddd5ce] bg-white px-4 py-3 text-sm outline-none transition focus:border-sun"
                  />
                  <select
                    name="gateway"
                    className="rounded-2xl border border-[#ddd5ce] bg-white px-4 py-3 text-sm outline-none transition focus:border-sun"
                  >
                    <option>Razorpay</option>
                    <option>Stripe</option>
                    <option>UPI</option>
                    <option>PayPal</option>
                  </select>
                  <textarea
                    name="message"
                    placeholder="Message to the trust"
                    className="md:col-span-2 min-h-32 rounded-2xl border border-[#ddd5ce] bg-white px-4 py-3 text-sm outline-none transition focus:border-sun"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="md:col-span-2 rounded-2xl bg-sun px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#de7f11]"
                  >
                    {loading ? "Preparing donation..." : "Continue to Secure Donation"}
                  </button>
                  {message ? <p className="md:col-span-2 text-sm text-rose-500">{message}</p> : null}
                </form>
              </div>

              <div className="rounded-[28px] bg-ink p-6 text-white">
                <p className="text-xs uppercase tracking-[0.28em] text-[#ffd596]">Quick Give</p>
                <div className="mt-5 flex aspect-square items-center justify-center rounded-[28px] border border-dashed border-white/20 bg-white/5">
                  <div className="text-center">
                    <QrCode className="mx-auto h-20 w-20 text-[#ffd596]" />
                    <p className="mt-4 text-sm text-white/72">UPI / QR donation placeholder</p>
                  </div>
                </div>
                <div className="mt-6 space-y-3 text-sm text-white/72">
                  <p>Frequency: {frequency === "one-time" ? "One-Time Donation" : "Monthly Support Plan"}</p>
                  <p>Receipt delivery: Automated email receipt and gratitude message</p>
                  <p>Post-payment flow: Success page, donor note, and campaign tagging</p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
