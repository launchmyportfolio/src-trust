import { AdminFormCard } from "@/components/admin/admin-form-card";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminTable } from "@/components/admin/admin-table";
import { events } from "@/lib/data";

export default function AdminEventsPage() {
  return (
    <AdminShell
      title="Publish events, blogs, and updates"
      copy="This module is intended for timeline posts, field reports, event recaps, video stories, and press-style updates."
    >
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <AdminTable
          title="Recent Posts"
          columns={["Title", "Date", "Location", "Category"]}
          rows={events.map((item) => [item.title, item.date, item.location, item.category])}
        />
        <AdminFormCard
          title="Create Event Post"
          description="Attach media, set dates and locations, then publish to the homepage feed and gallery surfaces."
          fields={[
            { label: "Post title" },
            { label: "Event date" },
            { label: "Location" },
            { label: "Story content", type: "textarea" }
          ]}
        />
      </div>
    </AdminShell>
  );
}
