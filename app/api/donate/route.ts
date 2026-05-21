import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  return NextResponse.json({
    ok: true,
    donationId: `DON-${Date.now()}`,
    receiptNumber: `SRC-${Date.now()}`,
    message: "Donation intent created. Connect this route to Razorpay, Stripe, UPI, or PayPal server APIs.",
    payload: body
  });
}
