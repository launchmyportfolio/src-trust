import { AdminFormCard } from "@/components/admin/admin-form-card";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminTable } from "@/components/admin/admin-table";
import { dashboardTables } from "@/lib/data";

export default function AdminVolunteersPage() {
  return (
    <AdminShell
      title="Review and approve volunteer requests"
      copy="This workflow supports intake screening, categorization by interest area, approvals, and organizer follow-ups."
    >
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <AdminTable
          title="Volunteer Applications"
          columns={["Name", "City", "Interest", "Status"]}
          rows={dashboardTables.volunteers.map((item) => [item.name, item.city, item.interest, item.status])}
        />
        <AdminFormCard
          title="Volunteer Workflow Settings"
          description="Customize onboarding emails, approval stages, and program assignment rules."
          fields={[
            { label: "Welcome email subject" },
            { label: "Interview stage label" },
            { label: "Program assignment rule" },
            { label: "Approval email body", type: "textarea" }
          ]}
        />
      </div>
    </AdminShell>
  );
}
