export default function AdminLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <main className="min-h-screen bg-slate-50 dark:bg-[#060b10]">{children}</main>;
}
