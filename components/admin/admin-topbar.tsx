"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export function AdminTopbar() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="flex flex-col gap-4 rounded-[28px] border border-slate-200 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/5 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Operations</p>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Manage the trust website, campaigns, media, and supporter flows.</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-ocean hover:text-ocean dark:border-white/10 dark:text-slate-200 dark:hover:text-white"
        >
          View Public Site
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-ocean dark:bg-white dark:text-ink"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
