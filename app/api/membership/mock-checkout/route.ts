import { randomUUID } from "node:crypto";
import { companyInfo, plans } from "@/lib/site-content";

type PaymentMethod = "debit-card" | "credit-card" | "upi";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function formatRupees(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ error: "This checkout request isn’t allowed." }, { status: 403 });
  }

  if (process.env.NODE_ENV === "production" && process.env.ENABLE_MOCK_PAYMENTS !== "true") {
    return Response.json(
      { error: "Demo payments are disabled here. Please contact the care team." },
      { status: 503 },
    );
  }

  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "The checkout details were not valid." }, { status: 400 });
  }

  const planSlug = typeof payload.planSlug === "string" ? payload.planSlug : "";
  const plan = plans.find((item) => item.slug === planSlug);
  const fullName = typeof payload.fullName === "string" ? payload.fullName.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const paymentMethod = payload.paymentMethod;
  const termsAccepted = payload.termsAccepted === true;
  const termsVersion = payload.termsVersion;

  if (!plan || plan.amount === null) {
    return Response.json({ error: "Choose a priced membership plan before checkout." }, { status: 400 });
  }
  if (fullName.length < 2 || fullName.length > 100) {
    return Response.json({ error: "Enter the member’s full name." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return Response.json({ error: "Enter a valid email address for the membership confirmation." }, { status: 400 });
  }
  if (!/^\+?[0-9\s()-]{10,16}$/.test(phone)) {
    return Response.json({ error: "Enter a valid phone number." }, { status: 400 });
  }
  if (!(paymentMethod === "debit-card" || paymentMethod === "credit-card" || paymentMethod === "upi")) {
    return Response.json({ error: "Choose debit card, credit card or UPI." }, { status: 400 });
  }
  if (!termsAccepted || termsVersion !== "membership-terms-v1") {
    return Response.json({ error: "Read and accept the current membership terms before continuing." }, { status: 400 });
  }

  const subtotal = plan.amount;
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;
  const dateCode = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const orderId = "RHS-MEM-" + dateCode + "-" + randomUUID().replaceAll("-", "").slice(0, 10).toUpperCase();
  const membershipId = orderId;

  let emailStatus: "sent" | "not_configured" | "failed" = "not_configured";
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const sendDemoEmail = process.env.ENABLE_MOCK_MEMBERSHIP_EMAILS === "true";

  if (apiKey && from && sendDemoEmail) {
    const safeName = escapeHtml(fullName);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safePlanName = escapeHtml(plan.name);
    const safeCoverage = escapeHtml(plan.coverage);
    const safePaymentMethod = escapeHtml(String(paymentMethod));
    const emailHtml = `
      <div style="font-family:Arial,sans-serif;color:#17362c;max-width:620px;margin:auto;line-height:1.6">
        <div style="background:#0f4934;color:#fff;padding:24px;border-radius:16px 16px 0 0">
          <p style="margin:0 0 8px;color:#a9e6c0;font-size:12px;letter-spacing:2px">DEMO CHECKOUT · NO PAYMENT TAKEN</p>
          <h1 style="margin:0;font-size:24px">Restore Health Services membership test receipt</h1>
        </div>
        <div style="padding:24px;background:#f7fbf8;border:1px solid #dce9e1;border-radius:0 0 16px 16px">
          <p>Hello ${safeName},</p>
          <p>This is a demo confirmation only. No money was collected and no real policy, insurance benefit or membership cover has been activated.</p>
          <h2 style="font-size:16px">Order and demo membership reference</h2>
          <p style="font-size:20px;font-weight:bold;color:#0f4934">${escapeHtml(orderId)}</p>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:8px 0">Plan</td><td style="padding:8px 0;text-align:right">${safePlanName}</td></tr>
            <tr><td style="padding:8px 0">Member coverage</td><td style="padding:8px 0;text-align:right">${safeCoverage}</td></tr>
            <tr><td style="padding:8px 0">Plan price</td><td style="padding:8px 0;text-align:right">${formatRupees(subtotal)}</td></tr>
            <tr><td style="padding:8px 0">GST (5%)</td><td style="padding:8px 0;text-align:right">${formatRupees(gst)}</td></tr>
            <tr><td style="padding:8px 0;font-weight:bold">Demo total</td><td style="padding:8px 0;text-align:right;font-weight:bold">${formatRupees(total)}</td></tr>
          </table>
          <p><strong>Selected demo method:</strong> ${safePaymentMethod}</p>
          <p><strong>Member email:</strong> ${safeEmail}<br/><strong>Phone:</strong> ${safePhone}</p>
          <p>For a real purchase, request the approved membership schedule and complete payment through an enabled payment provider.</p>
          <p style="color:#71877d;font-size:12px">Restore Health Services · ${escapeHtml(companyInfo.email)}</p>
        </div>
      </div>`;

    try {
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + apiKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [email],
          reply_to: companyInfo.issuanceEmail,
          subject: "Demo membership receipt · " + orderId,
          html: emailHtml,
        }),
      });
      emailStatus = emailResponse.ok ? "sent" : "failed";
    } catch {
      emailStatus = "failed";
    }
  }

  return Response.json({
    status: "demo_issued",
    realPayment: false,
    orderId,
    membershipId,
    emailStatus,
    email,
    subtotal,
    gst,
    total,
  });
}
