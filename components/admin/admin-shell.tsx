import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AdminTopbar } from "@/components/admin/admin-topbar";

export function AdminShell({
  title,
  copy,
  children
}: {
  title: string;
  copy: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-shell py-8 lg:py-10">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div className="space-y-6">
          <div className="rounded-[32px] bg-gradient-to-br from-ink via-ocean to-ink p-8 text-white shadow-soft">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Admin Dashboard</p>
            <h1 className="mt-4 font-display text-4xl font-semibold">{title}</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75">{copy}</p>
          </div>
          <AdminTopbar />
          {children}
        </div>
      </div>
    </div>
  );
}
