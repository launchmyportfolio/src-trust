import Link from "next/link";

export default async function DonationSuccessPage({
  searchParams
}: {
  searchParams: Promise<{ receipt?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-ink via-ocean to-ink px-4">
      <div className="w-full max-w-2xl rounded-[36px] border border-white/10 bg-white/10 p-8 text-white shadow-soft backdrop-blur-xl">
        <p className="text-xs uppercase tracking-[0.32em] text-gold">Donation Success</p>
        <h1 className="mt-4 font-display text-5xl font-semibold">Thank you for standing with SRC-Trust.</h1>
        <p className="mt-5 text-sm leading-8 text-white/75">
          Your contribution has been recorded and the platform is ready to issue an email receipt, donor appreciation
          note, and gateway-confirmed payment reference.
        </p>
        <div className="mt-8 rounded-[28px] border border-white/10 bg-white/10 p-6">
          <p className="text-sm uppercase tracking-[0.28em] text-white/55">Receipt Number</p>
          <p className="mt-2 font-display text-3xl font-semibold">{params.receipt ?? "SRC-DEMO-RECEIPT"}</p>
        </div>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link href="/" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-4 text-sm font-semibold text-ink">
            Return Home
          </Link>
          <Link
            href="/admin/donations"
            className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-4 text-sm font-semibold text-white"
          >
            View Donation Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
