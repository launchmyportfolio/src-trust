"use client";

import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { Mail, MapPinned, MessageCircleMore, PhoneCall } from "lucide-react";
import { useState } from "react";

export function ContactSection() {
  const [volunteerStatus, setVolunteerStatus] = useState("");
  const [contactStatus, setContactStatus] = useState("");

  const handleVolunteer = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    const response = await fetch("/api/volunteer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    setVolunteerStatus(response.ok ? "Volunteer request submitted for review." : "Unable to submit request.");
    if (response.ok) {
      event.currentTarget.reset();
    }
  };

  const handleContact = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    setContactStatus(response.ok ? "Message sent to the trust team." : "Unable to send message right now.");
    if (response.ok) {
      event.currentTarget.reset();
    }
  };

  return (
    <section id="contact" className="bg-[#f7f3ef] py-20 lg:py-24">
      <div className="section-shell grid gap-8 xl:grid-cols-[0.88fr_1.12fr]">
        <FadeIn className="space-y-8">
          <SectionHeading
            eyebrow="Volunteer & Contact"
            title="Make it easy for supporters to volunteer, visit, and stay close to the trust."
            copy="The structure is unchanged, but the interface now uses softer panels and calmer color contrast to stay aligned with the new homepage direction."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Mail, label: "Email", value: "care@src-trust.org" },
              { icon: PhoneCall, label: "Call", value: "+91 90000 12345" },
              { icon: MessageCircleMore, label: "WhatsApp", value: "+91 90000 12345" },
              { icon: MapPinned, label: "Office", value: "Vijayawada, Andhra Pradesh, India" }
            ].map((item) => (
              <div key={item.label} className="paper-card p-6">
                <item.icon className="h-6 w-6 text-sun" />
                <p className="mt-4 text-xs uppercase tracking-[0.28em] text-slate-500">{item.label}</p>
                <p className="mt-2 text-2xl font-semibold">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="paper-card p-4">
            <iframe
              title="SRC-Trust map"
              src="https://www.google.com/maps?q=Vijayawada%20Andhra%20Pradesh&z=12&output=embed"
              className="h-[320px] w-full rounded-[28px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="paper-card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sun">
                Volunteer Registration
              </p>
              <form onSubmit={handleVolunteer} className="mt-5 grid gap-4">
                <input
                  name="fullName"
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
                  name="phone"
                  type="text"
                  placeholder="Phone number"
                  className="rounded-2xl border border-[#ddd5ce] bg-white px-4 py-3 text-sm outline-none transition focus:border-sun"
                />
                <input
                  name="city"
                  type="text"
                  placeholder="City"
                  className="rounded-2xl border border-[#ddd5ce] bg-white px-4 py-3 text-sm outline-none transition focus:border-sun"
                />
                <select
                  name="interests"
                  className="rounded-2xl border border-[#ddd5ce] bg-white px-4 py-3 text-sm outline-none transition focus:border-sun"
                >
                  <option>Food drives</option>
                  <option>Medical camps</option>
                  <option>Education support</option>
                  <option>Disaster relief</option>
                </select>
                <textarea
                  name="message"
                  placeholder="Tell us how you would like to help"
                  className="min-h-28 rounded-2xl border border-[#ddd5ce] bg-white px-4 py-3 text-sm outline-none transition focus:border-sun"
                />
                <button
                  type="submit"
                  className="rounded-2xl bg-sun px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#de7f11]"
                >
                  Submit Volunteer Request
                </button>
                {volunteerStatus ? <p className="text-sm text-slate-700">{volunteerStatus}</p> : null}
              </form>
            </div>

            <div className="paper-card p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sun">
                Contact The Trust
              </p>
              <form onSubmit={handleContact} className="mt-5 grid gap-4">
                <input
                  name="name"
                  type="text"
                  placeholder="Your name"
                  className="rounded-2xl border border-[#ddd5ce] bg-white px-4 py-3 text-sm outline-none transition focus:border-sun"
                />
                <input
                  name="email"
                  type="email"
                  placeholder="Email address"
                  className="rounded-2xl border border-[#ddd5ce] bg-white px-4 py-3 text-sm outline-none transition focus:border-sun"
                />
                <input
                  name="subject"
                  type="text"
                  placeholder="Subject"
                  className="rounded-2xl border border-[#ddd5ce] bg-white px-4 py-3 text-sm outline-none transition focus:border-sun"
                />
                <textarea
                  name="message"
                  placeholder="Message"
                  className="min-h-40 rounded-2xl border border-[#ddd5ce] bg-white px-4 py-3 text-sm outline-none transition focus:border-sun"
                />
                <button
                  type="submit"
                  className="rounded-2xl bg-ink px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-900"
                >
                  Send Message
                </button>
                {contactStatus ? <p className="text-sm text-slate-700">{contactStatus}</p> : null}
              </form>

              <div className="mt-6 rounded-[26px] bg-[#f7f3ef] p-5 text-sm leading-7 text-slate-600">
                Social links: Instagram, Facebook, LinkedIn, YouTube, and WhatsApp quick connect can be managed from the
                admin settings panel.
              </div>
            </div>
          </div>
        </FadeIn>
      </div>

      <a
        href="https://wa.me/919000012345"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 rounded-full bg-sun px-5 py-4 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[#de7f11]"
      >
        <MessageCircleMore className="h-5 w-5" />
        WhatsApp
      </a>
    </section>
  );
}
