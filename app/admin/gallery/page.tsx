import { AdminFormCard } from "@/components/admin/admin-form-card";
import { AdminShell } from "@/components/admin/admin-shell";
import { AdminTable } from "@/components/admin/admin-table";
import { gallery } from "@/lib/data";

export default function AdminGalleryPage() {
  return (
    <AdminShell
      title="Organize media, albums, and visual storytelling"
      copy="Gallery management supports drag-and-drop uploads, album tagging, Cloudinary or S3 storage, and image-video grouping."
    >
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <AdminTable
          title="Gallery Assets"
          columns={["Title", "Type", "Tag", "Status"]}
          rows={gallery.map((item, index) => [item.title, item.type, item.tag, index < 4 ? "Featured" : "Published"])}
        />
        <AdminFormCard
          title="Upload Media"
          description="Replace this form with a drag-and-drop uploader tied to signed upload URLs for production media handling."
          fields={[
            { label: "Album name" },
            { label: "Media type", type: "select", options: ["Image", "Video"] },
            { label: "Caption" },
            { label: "Description", type: "textarea" }
          ]}
        />
      </div>
    </AdminShell>
  );
}
