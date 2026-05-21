import { signAdminToken } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@src-trust.org";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "src-admin";

  if (email !== adminEmail || password !== adminPassword) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const token = await signAdminToken({ email, role: "admin" });
  const response = NextResponse.json({ ok: true });

  response.cookies.set("src-admin-token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12
  });

  return response;
}
