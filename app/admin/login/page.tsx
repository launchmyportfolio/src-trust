"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("admin@src-trust.org");
  const [password, setPassword] = useState("src-admin");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      setError("Invalid admin credentials.");
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-ink via-ocean to-ink px-4">
      <div className="w-full max-w-md rounded-[36px] border border-white/10 bg-white/10 p-8 text-white shadow-soft backdrop-blur-xl">
        <p className="text-xs uppercase tracking-[0.32em] text-gold">SRC-Trust Admin</p>
        <h1 className="mt-4 font-display text-4xl font-semibold">Secure access</h1>
        <p className="mt-3 text-sm leading-7 text-white/75">
          Use demo credentials now, then replace them with real database-backed admin accounts and hashed passwords.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm outline-none"
          />
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm outline-none"
          />
          <button type="submit" className="rounded-full bg-white px-6 py-4 text-sm font-semibold text-ink">
            Login to Dashboard
          </button>
          {error ? <p className="text-sm text-rose-200">{error}</p> : null}
        </form>

        <p className="mt-6 text-xs uppercase tracking-[0.24em] text-white/50">
          Demo: admin@src-trust.org / src-admin
        </p>
      </div>
    </main>
  );
}
