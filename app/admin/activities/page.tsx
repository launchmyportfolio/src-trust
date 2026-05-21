import { AdminFormCard } from "@/components/admin/admin-form-card";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminTable } from "@/components/admin/admin-table";
import { activities } from "@/lib/data";

export default function AdminActivitiesPage() {
  return (
    <AdminShell
      title="Manage charity activities"
      copy="Create, edit, feature, or retire programs across food support, healthcare, education, relief operations, and community welfare."
    >
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <AdminTable
          title="Programs"
          columns={["Activity", "Impact", "Status"]}
          rows={activities.map((item, index) => [item.title, item.impact, index < 6 ? "Published" : "Draft"])}
        />
        <AdminFormCard
          title="Add or Edit Program"
          description="Rich text, icons, media, and featured placement can all connect to the same content model."
          fields={[
            { label: "Program title" },
            { label: "Impact summary" },
            { label: "Category", type: "select", options: ["Healthcare", "Education", "Emergency", "Livelihood"] },
            { label: "Description", type: "textarea" }
          ]}
        />
      </div>
    </AdminShell>
  );
}
