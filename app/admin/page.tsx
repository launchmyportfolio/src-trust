import { AdminFormCard } from "@/components/admin/admin-form-card";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminTable } from "@/components/admin/admin-table";
import { dashboardMetrics, dashboardTables } from "@/lib/data";

export default function AdminDashboardPage() {
  return (
    <AdminShell
      title="Control the entire digital presence of SRC-Trust"
      copy="The dashboard is designed for daily NGO operations: content updates, donor visibility, volunteer approvals, hero management, media organization, and campaign reporting."
    >
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardMetrics.map((metric) => (
          <div key={metric.label} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/5">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">{metric.label}</p>
            <p className="mt-4 font-display text-4xl font-semibold">{metric.value}</p>
            <p className="mt-3 text-sm text-leaf">{metric.trend}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <AdminTable
          title="Recent Donations"
          columns={["Donor", "Amount", "Gateway", "Campaign", "Status"]}
          rows={dashboardTables.donations.map((item) => [item.donor, item.amount, item.mode, item.campaign, item.status])}
        />
        <AdminTable
          title="Volunteer Queue"
          columns={["Name", "City", "Interest", "Status"]}
          rows={dashboardTables.volunteers.map((item) => [item.name, item.city, item.interest, item.status])}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <AdminTable
          title="Content Pipeline"
          columns={["Title", "Type", "Author", "Status"]}
          rows={dashboardTables.posts.map((item) => [item.title, item.type, item.author, item.status])}
        />
        <AdminFormCard
          title="Homepage Controls"
          description="Update the hero banner, trust statistics, CTA messaging, and featured stories without touching code."
          fields={[
            { label: "Hero headline" },
            { label: "Hero subheadline", type: "textarea" },
            { label: "Primary CTA label" },
            { label: "Secondary CTA label" }
          ]}
        />
      </section>
    </AdminShell>
  );
}
