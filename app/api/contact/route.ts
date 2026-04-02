import { NextResponse } from "next/server";

import { validateContactInput } from "@/lib/validation";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const result = validateContactInput(payload);

  if (!result.success) {
    return NextResponse.json(
      { ok: false, errors: result.errors },
      { status: 400 },
    );
  }

  const { firstName, email, message } = result.data;

  // TODO: Wire this to the chosen email, CRM, or database destination.
  console.info("Contact inquiry", {
    firstName,
    email,
    message,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({
    ok: true,
    message:
      "Your message has been received. You can expect a thoughtful reply soon.",
  });
}
