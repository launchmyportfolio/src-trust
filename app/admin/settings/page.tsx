import { AdminFormCard } from "@/components/admin/admin-form-card";
import { AdminShell } from "@/components/admin/admin-shell";

export default function AdminSettingsPage() {
  return (
    <AdminShell
      title="Configure trust-wide settings and integrations"
      copy="Use settings for contact details, social links, hero sliders, maps, email integration, storage providers, and payment gateway keys."
    >
      <div className="grid gap-6 xl:grid-cols-2">
        <AdminFormCard
          title="Organization Details"
          description="Edit public trust details that appear across the website, contact surfaces, and receipts."
          fields={[
            { label: "Trust email" },
            { label: "Phone number" },
            { label: "WhatsApp number" },
            { label: "Office address", type: "textarea" }
          ]}
        />
        <AdminFormCard
          title="Integration Controls"
          description="Production deployments should wire these values through secure environment variables and admin-safe key management."
          fields={[
            { label: "Razorpay key id" },
            { label: "Stripe publishable key" },
            { label: "Cloudinary cloud name" },
            { label: "Google Maps embed URL", type: "textarea" }
          ]}
        />
      </div>
    </AdminShell>
  );
}
