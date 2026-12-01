import { randomUUID } from "node:crypto";
import nodemailer from "nodemailer";
import { companyInfo, plans } from "@/lib/site-content";
import { MEMBERSHIP_TERMS_VERSION } from "@/lib/membership-terms";

type PaymentMethod = "debit-card" | "credit-card" | "upi";
type MailDeliveryStatus = "sent" | "not_configured" | "failed";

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

function createMailer() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM_EMAIL;
  const port = Number(process.env.SMTP_PORT || 587);

  if (!host || !user || !pass || !from || !Number.isInteger(port) || port < 1 || port > 65535) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    auth: { user, pass },
  });
}

async function sendConfiguredMail(
  transporter: NonNullable<ReturnType<typeof createMailer>>,
  message: {
    to: string;
    replyTo?: string;
    subject: string;
    text: string;
    html: string;
  },
): Promise<MailDeliveryStatus> {
  try {
    const from = process.env.SMTP_FROM_EMAIL;
    if (!from) return "not_configured";
    const result = await transporter.sendMail({ from, ...message });
    return Array.isArray(result.accepted) && result.accepted.length > 0 ? "sent" : "failed";
  } catch {
    return "failed";
  }
}

async function sendConfirmationEmail({
  transporter,
  fullName,
  email,
  planName,
  membershipId,
  subtotal,
  gst,
  total,
}: {
  transporter: NonNullable<ReturnType<typeof createMailer>>;
  fullName: string;
  email: string;
  planName: string;
  membershipId: string;
  subtotal: number;
  gst: number;
  total: number;
}) {
  const appUrl = "https://play.google.com/store";
  const safeName = escapeHtml(fullName);
  const safePlanName = escapeHtml(planName);
  const safeMembershipId = escapeHtml(membershipId);
  return sendConfiguredMail(transporter, {
    to: email,
    replyTo: companyInfo.issuanceEmail,
    subject: "Your demo membership number · " + membershipId,
    text: [
      `Namaste ${fullName},`,
      "",
      `Your demo membership number is ${membershipId}.`,
      `Plan: ${planName}`,
      `Demo total: ${formatRupees(total)} (includes ${formatRupees(gst)} GST).`,
      "",
      "The care team will send your invoice separately shortly. This was a demo checkout: no money was collected and no real membership or insurance cover was activated.",
      "",
      `For seamless booking, download our app: ${appUrl}`,
      "",
      `For help, contact ${companyInfo.issuanceEmail}.`,
      "Restore Health Services",
    ].join("\n"),
    html: `
        <div style="font-family:Arial,sans-serif;color:#17362c;max-width:620px;margin:auto;line-height:1.6">
          <div style="background:#0f4934;color:#fff;padding:24px;border-radius:16px 16px 0 0">
            <p style="margin:0 0 8px;color:#a9e6c0;font-size:12px;letter-spacing:2px">DEMO CHECKOUT · NO PAYMENT TAKEN</p>
            <h1 style="margin:0;font-size:24px">Your membership number is ready</h1>
          </div>
          <div style="padding:24px;background:#f7fbf8;border:1px solid #dce9e1;border-radius:0 0 16px 16px">
            <p>Namaste ${safeName},</p>
            <p>Your demo membership number is:</p>
            <p style="font-size:20px;font-weight:bold;color:#0f4934">${safeMembershipId}</p>
            <table style="width:100%;border-collapse:collapse">
              <tr><td style="padding:8px 0">Plan</td><td style="padding:8px 0;text-align:right">${safePlanName}</td></tr>
              <tr><td style="padding:8px 0">Plan price</td><td style="padding:8px 0;text-align:right">${formatRupees(subtotal)}</td></tr>
              <tr><td style="padding:8px 0">GST (5%)</td><td style="padding:8px 0;text-align:right">${formatRupees(gst)}</td></tr>
              <tr><td style="padding:8px 0;font-weight:bold">Demo total</td><td style="padding:8px 0;text-align:right;font-weight:bold">${formatRupees(total)}</td></tr>
            </table>
            <p>Our care team will send your invoice separately shortly. This was a demo checkout: no money was collected and no real membership or insurance cover was activated.</p>
            <p><a href="${appUrl}" style="display:inline-block;padding:12px 17px;color:#fff;background:#0f4934;border-radius:999px;text-decoration:none;font-weight:bold">Download our app on Google Play</a></p>
            <p style="color:#71877d;font-size:12px">Restore Health Services · ${escapeHtml(companyInfo.email)}</p>
          </div>
        </div>`,
  });
}

async function sendIssuanceNotificationEmail({
  transporter,
  fullName,
  email,
  phone,
  planName,
  membershipId,
  subtotal,
  gst,
  total,
  paymentMethod,
}: {
  transporter: NonNullable<ReturnType<typeof createMailer>>;
  fullName: string;
  email: string;
  phone: string;
  planName: string;
  membershipId: string;
  subtotal: number;
  gst: number;
  total: number;
  paymentMethod: PaymentMethod;
}) {
  const safeName = escapeHtml(fullName);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safePlanName = escapeHtml(planName);
  const safeMembershipId = escapeHtml(membershipId);
  const safePaymentMethod = escapeHtml(paymentMethod);

  return sendConfiguredMail(transporter, {
    to: companyInfo.issuanceEmail,
    replyTo: email,
    subject: "New demo membership order · " + membershipId,
    text: [
      "A new demo membership checkout was completed.",
      "",
      `Member: ${fullName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Plan: ${planName}`,
      `Demo membership number: ${membershipId}`,
      `Plan price: ${formatRupees(subtotal)}`,
      `GST (5%): ${formatRupees(gst)}`,
      `Demo total: ${formatRupees(total)}`,
      `Selected demo payment method: ${paymentMethod}`,
      "",
      "No money was collected and no real membership or insurance cover was activated.",
    ].join("\n"),
    html: `
      <div style="font-family:Arial,sans-serif;color:#17362c;max-width:620px;margin:auto;line-height:1.6">
        <h1 style="color:#0f4934">New demo membership order</h1>
        <p><strong>Demo membership number:</strong> ${safeMembershipId}</p>
        <table style="width:100%;border-collapse:collapse">
          <tr><td style="padding:8px 0">Member</td><td style="padding:8px 0">${safeName}</td></tr>
          <tr><td style="padding:8px 0">Email</td><td style="padding:8px 0">${safeEmail}</td></tr>
          <tr><td style="padding:8px 0">Phone</td><td style="padding:8px 0">${safePhone}</td></tr>
          <tr><td style="padding:8px 0">Plan</td><td style="padding:8px 0">${safePlanName}</td></tr>
          <tr><td style="padding:8px 0">Plan price</td><td style="padding:8px 0">${formatRupees(subtotal)}</td></tr>
          <tr><td style="padding:8px 0">GST (5%)</td><td style="padding:8px 0">${formatRupees(gst)}</td></tr>
          <tr><td style="padding:8px 0;font-weight:bold">Demo total</td><td style="padding:8px 0;font-weight:bold">${formatRupees(total)}</td></tr>
          <tr><td style="padding:8px 0">Payment method selected</td><td style="padding:8px 0">${safePaymentMethod}</td></tr>
        </table>
        <p>This was a demo checkout. No money was collected and no real membership or insurance cover was activated.</p>
      </div>`,
  });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return Response.json({ error: "This checkout request is not allowed." }, { status: 403 });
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

  if (!plan || plan.amount === null) {
    return Response.json({ error: "Choose a priced membership plan before checkout." }, { status: 400 });
  }
  if (fullName.length < 2 || fullName.length > 100) {
    return Response.json({ error: "Enter the member's full name." }, { status: 400 });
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
  if (!termsAccepted || payload.termsVersion !== MEMBERSHIP_TERMS_VERSION) {
    return Response.json({ error: "Read and accept the current membership terms before continuing." }, { status: 400 });
  }

  const transporter = createMailer();
  if (!transporter) {
    return Response.json(
      { error: "Checkout email delivery is not configured. Set the SMTP environment variables before issuing a membership number." },
      { status: 503 },
    );
  }

  const subtotal = plan.amount;
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;
  const dateCode = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const membershipId = "RHS-MEM-" + dateCode + "-" + randomUUID().replaceAll("-", "").slice(0, 10).toUpperCase();
  const [customerEmailStatus, issuanceEmailStatus] = await Promise.all([
    sendConfirmationEmail({
      transporter,
      fullName,
      email,
      planName: plan.name,
      membershipId,
      subtotal,
      gst,
      total,
    }),
    sendIssuanceNotificationEmail({
      transporter,
      fullName,
      email,
      phone,
      planName: plan.name,
      membershipId,
      subtotal,
      gst,
      total,
      paymentMethod,
    }),
  ]);

  const emailStatus = customerEmailStatus === "sent" && issuanceEmailStatus === "sent"
    ? "sent"
    : customerEmailStatus === "sent" || issuanceEmailStatus === "sent"
      ? "partial"
      : "failed";

  if (emailStatus !== "sent") {
    console.error("Membership checkout email delivery was incomplete", {
      membershipId,
      customerEmailStatus,
      issuanceEmailStatus,
    });
    return Response.json(
      { error: "One or more checkout emails could not be delivered. Please contact the care team before retrying." },
      { status: 502 },
    );
  }

  return Response.json({
    status: "demo_issued",
    realPayment: false,
    orderId: membershipId,
    membershipId,
    emailStatus,
    issuanceEmailStatus,
    email,
    subtotal,
    gst,
    total,
  });
}
