import { AdminFormCard } from "@/components/admin/admin-form-card";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminTable } from "@/components/admin/admin-table";
import { dashboardTables } from "@/lib/data";

export default function AdminDonationsPage() {
  return (
    <AdminShell
      title="Track donors, payments, and acknowledgements"
      copy="Donation management is designed for gateway reconciliation, donor exports, campaign tagging, receipts, and success follow-ups."
    >
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <AdminTable
          title="Donation Records"
          columns={["Donor", "Amount", "Gateway", "Campaign", "Status"]}
          rows={dashboardTables.donations.map((item) => [item.donor, item.amount, item.mode, item.campaign, item.status])}
        />
        <AdminFormCard
          title="Receipt & Donor Settings"
          description="Control donor messaging, receipt prefixes, tax note content, and thank-you flow messaging."
          fields={[
            { label: "Receipt prefix" },
            { label: "Donor thank-you title" },
            { label: "Default campaign" },
            { label: "Receipt footer", type: "textarea" }
          ]}
        />
      </div>
    </AdminShell>
  );
}
