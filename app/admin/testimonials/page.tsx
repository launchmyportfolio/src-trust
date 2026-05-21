import { AdminFormCard } from "@/components/admin/admin-form-card";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminTable } from "@/components/admin/admin-table";
import { testimonials } from "@/lib/data";

export default function AdminTestimonialsPage() {
  return (
    <AdminShell
      title="Curate donor, volunteer, and beneficiary voices"
      copy="Testimonials can be managed as featured quotes for the homepage carousel, impact reports, and campaign landing pages."
    >
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <AdminTable
          title="Testimonial Library"
          columns={["Name", "Role", "Type"]}
          rows={testimonials.map((item) => [item.name, item.role, "Featured"])}
        />
        <AdminFormCard
          title="Add Testimonial"
          description="Publish text, audio, or video-backed stories while controlling visibility and review state."
          fields={[
            { label: "Name" },
            { label: "Role / relationship" },
            { label: "Media type", type: "select", options: ["Text", "Video", "Audio"] },
            { label: "Quote", type: "textarea" }
          ]}
        />
      </div>
    </AdminShell>
  );
}
