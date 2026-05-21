"use client";

import { cn } from "@/lib/utils";
import {
  Activity,
  BadgeIndianRupee,
  FolderKanban,
  ImageIcon,
  LayoutDashboard,
  MessageSquareQuote,
  Settings,
  Users
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/activities", label: "Activities", icon: Activity },
  { href: "/admin/events", label: "Events & Posts", icon: FolderKanban },
  { href: "/admin/gallery", label: "Gallery", icon: ImageIcon },
  { href: "/admin/donations", label: "Donations", icon: BadgeIndianRupee },
  { href: "/admin/volunteers", label: "Volunteers", icon: Users },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/settings", label: "Settings", icon: Settings }
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full rounded-[32px] border border-slate-200 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/5 lg:sticky lg:top-6 lg:w-[280px] lg:self-start">
      <div className="mb-8 border-b border-slate-200 pb-5 dark:border-white/10">
        <p className="font-display text-3xl font-semibold">SRC Admin</p>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Operational control for content, media, and giving.</p>
      </div>

      <nav className="space-y-2">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                active
                  ? "bg-ink text-white dark:bg-white dark:text-ink"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
