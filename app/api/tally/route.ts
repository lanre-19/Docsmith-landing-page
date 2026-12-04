import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type TallyField = { label?: string; type?: string; value?: unknown };
type TallyWebhook = {
  eventId?: string;
  eventType?: string;
  data?: { submissionId?: string; fields?: TallyField[] };
};

function signatureMatches(payload: string, receivedSignature: string, secret: string) {
  const expected = createHmac("sha256", secret).update(payload).digest("base64");
  const expectedBuffer = Buffer.from(expected);
  const receivedBuffer = Buffer.from(receivedSignature);
  return expectedBuffer.length === receivedBuffer.length && timingSafeEqual(expectedBuffer, receivedBuffer);
}

function extractEmail(fields: TallyField[] = []) {
  const emailField = fields.find((field) => field.type === "INPUT_EMAIL" || field.label?.toLowerCase().includes("email"));
  return typeof emailField?.value === "string" ? emailField.value.trim() : undefined;
}

async function sendConfirmation({ email, eventId }: { email: string; eventId: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) throw new Error("Resend configuration is missing.");

  const result = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `docsmith-application-${eventId}`,
    },
    body: JSON.stringify({
      from,
      to: [email],
      subject: "We received your Docsmith early-access application",
      html: "<p>Thanks for applying for early access to Docsmith.</p><p>We’ll review your application and be in touch if there’s a fit for an early access conversation.</p>",
      text: "Thanks for applying for early access to Docsmith. We’ll review your application and be in touch if there’s a fit for an early access conversation.",
    }),
  });

  if (!result.ok) throw new Error(`Resend request failed with status ${result.status}.`);
}

export async function POST(request: Request) {
  const secret = process.env.TALLY_WEBHOOK_SIGNING_SECRET;
  const signature = request.headers.get("tally-signature");
  const rawPayload = await request.text();

  if (!secret) {
    console.error("Tally webhook rejected: signing secret is not configured.");
    return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });
  }

  if (!signature || !signatureMatches(rawPayload, signature, secret)) {
    console.warn("Tally webhook rejected: invalid signature.");
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  let payload: TallyWebhook;
  try {
    payload = JSON.parse(rawPayload) as TallyWebhook;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  if (payload.eventType !== "FORM_RESPONSE" || !payload.eventId) {
    return NextResponse.json({ received: true });
  }

  const email = extractEmail(payload.data?.fields);
  if (!email) {
    console.warn("Tally webhook received a response without an email field.");
    return NextResponse.json({ received: true });
  }

  try {
    await sendConfirmation({ email, eventId: payload.eventId });
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Tally webhook email delivery failed.", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Could not process webhook." }, { status: 500 });
  }
}
