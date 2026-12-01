"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { Icon } from "@/components/icon";
import { companyInfo, type MembershipPlan } from "@/lib/site-content";

type PaymentMethod = "debit-card" | "credit-card" | "upi";
type CheckoutResult = {
  orderId: string;
  membershipId: string;
  emailStatus: "sent" | "not_configured" | "failed";
  email: string;
  subtotal: number;
  gst: number;
  total: number;
};

const paymentMethods: { id: PaymentMethod; title: string; mark: string }[] = [
  { id: "debit-card", title: "Debit card", mark: "DC" },
  { id: "credit-card", title: "Credit card", mark: "CC" },
  { id: "upi", title: "UPI", mark: "UPI" },
];

const membershipTerms = [
  {
    title: "1. Membership period and issue",
    body: "These plans are annual memberships. The membership start and end dates, covered members and final benefits must match the membership schedule issued for the selected plan.",
  },
  {
    title: "2. Benefits and service limits",
    body: "Doctor consultations, diagnostics, medicine services, Hospicash and personal accident benefits are available only where included in your selected membership schedule. Eligibility, usage limits, exclusions, provider availability and claim conditions vary by plan and service partner. Review the written schedule before purchase.",
  },
  {
    title: "3. Price and tax",
    body: "The displayed plan price is before GST. This checkout adds 5% GST and shows the payable total before you continue. Custom memberships are quoted separately; no payment is accepted until a quote and its schedule are confirmed.",
  },
  {
    title: "4. Cancellation and refund",
    body: "Under the published Cancellation and Refund Policy, once a policy has been issued it cannot be cancelled and its premium is not refunded. The stated reason is that the applicable amount is transferred to the service partner after issue. Contact the team before purchase or issue if you have questions.",
  },
  {
    title: "5. Healthcare and service availability",
    body: "Website information is not medical advice or a substitute for diagnosis or treatment. Services depend on location, eligibility and partner availability. In a medical emergency, contact an appropriate emergency healthcare provider.",
  },
  {
    title: "6. Demo payment on this checkout",
    body: "Debit card, credit card and UPI are currently simulated choices. No card number, UPI PIN or bank credential is requested, and no money is collected. A successful demo creates a demo order reference only; it does not activate insurance, policy cover or a real paid membership.",
  },
  {
    title: "7. Order reference and email",
    body: "A demo order ID is generated after the simulated payment step. It is also shown as the demo membership reference. A demo confirmation email is sent only when the site owner has configured email delivery; otherwise the result stays on screen.",
  },
  {
    title: "8. Other terms",
    body: "These membership notes supplement the website Terms and Conditions and the published Cancellation and Refund Policy. If a detail is not listed here, ask the care team for the approved membership schedule before purchase.",
  },
];

function formatRupees(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function MembershipCheckout({ plan }: { plan: MembershipPlan }) {
  const [termsOpen, setTermsOpen] = useState(false);
  const [termsViewed, setTermsViewed] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | "">("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<CheckoutResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!termsOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTermsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [termsOpen]);

  if (plan.amount === null) {
    return (
      <aside className="membership-checkout-panel membership-custom-panel">
        <span className="eyebrow">PERSONALIZED QUOTE</span>
        <h2>Let’s shape your membership.</h2>
        <p>Tell us who needs cover and which services matter. Our team will confirm the price, covered members and written benefit schedule before payment.</p>
        <ul className="membership-custom-checklist">
          <li><Icon name="check" />Discuss member and family requirements</li>
          <li><Icon name="check" />Review the plan benefits and limits</li>
          <li><Icon name="check" />Receive a confirmed quote before checkout</li>
        </ul>
        <Link className="button button-dark membership-custom-cta" href="/services/contact-us">
          Request a custom quote <Icon name="arrow" />
        </Link>
        <span className="membership-custom-note">Payment options appear after the custom schedule and price are agreed.</span>
      </aside>
    );
  }

  const subtotal = plan.amount;
  const gst = Math.round(subtotal * 0.05);
  const total = subtotal + gst;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/membership/mock-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planSlug: plan.slug,
          fullName: String(formData.get("fullName") || ""),
          email: String(formData.get("email") || ""),
          phone: String(formData.get("phone") || ""),
          paymentMethod,
          termsAccepted,
          termsVersion: "membership-terms-v1",
        }),
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || "We couldn’t complete the demo checkout. Please try again.");
      }

      setResult(payload as CheckoutResult);
    } catch (checkoutError) {
      setError(checkoutError instanceof Error ? checkoutError.message : "We couldn’t complete the demo checkout. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  async function copyOrderId() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.orderId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <aside className="membership-checkout-panel">
        {result ? (
          <div className="membership-result" role="status" aria-live="polite">
            <span className="membership-result-icon"><Icon name="check" /></span>
            <span className="eyebrow">DEMO CHECKOUT COMPLETE</span>
            <h2>Your order reference is ready.</h2>
            <p className="membership-demo-warning">No money was collected and no real policy or membership cover has been activated.</p>
            <div className="membership-order-id">
              <span>ORDER / MEMBERSHIP ID</span>
              <strong>{result.orderId}</strong>
              <button type="button" onClick={copyOrderId}>{copied ? "Copied" : "Copy ID"}</button>
            </div>
            <dl className="membership-result-summary">
              <div><dt>Plan</dt><dd>{plan.price} + GST</dd></div>
              <div><dt>Demo total</dt><dd>{formatRupees(result.total)}</dd></div>
              <div><dt>Confirmation email</dt><dd>{result.email}</dd></div>
            </dl>
            <div className={result.emailStatus === "sent" ? "membership-email-status is-sent" : "membership-email-status"}>
              {result.emailStatus === "sent"
                ? "Demo confirmation email sent. It is clearly marked as a test and does not activate real cover."
                : result.emailStatus === "not_configured"
                  ? "Email delivery isn’t connected yet. The demo order ID is shown above; configure the email settings to send confirmations."
                  : "The demo order was created, but the confirmation email could not be delivered. Please contact the care team with this order ID."}
            </div>
            <a className="membership-support-link" href={"mailto:" + companyInfo.issuanceEmail + "?subject=" + encodeURIComponent("Membership order " + result.orderId)}>
              Contact membership support <Icon name="arrow" />
            </a>
          </div>
        ) : (
          <>
            <div className="membership-checkout-heading">
              <span className="eyebrow">MEMBERSHIP CHECKOUT</span>
              <h2>Review your order.</h2>
              <p>Confirm your details, read the terms and choose a demo payment method.</p>
            </div>

            <div className="membership-order-summary">
              <div className="membership-order-plan">
                <span className="membership-order-mark"><Icon name="heart" /></span>
                <span><small>ANNUAL MEMBERSHIP</small><strong>{plan.name}</strong></span>
              </div>
              <div className="membership-price-line"><span>Plan price</span><strong>{formatRupees(subtotal)}</strong></div>
              <div className="membership-price-line"><span>GST (5%)</span><strong>{formatRupees(gst)}</strong></div>
              <div className="membership-price-line membership-price-total"><span>Total</span><strong>{formatRupees(total)}</strong></div>
            </div>

            <form className="membership-form" onSubmit={handleSubmit}>
              <div className="membership-form-fields">
                <label className="membership-field">
                  Full name
                  <input name="fullName" autoComplete="name" required maxLength={100} placeholder="Name on the membership" />
                </label>
                <label className="membership-field">
                  Email for membership confirmation
                  <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
                </label>
                <label className="membership-field">
                  Phone number
                  <input name="phone" type="tel" autoComplete="tel" inputMode="tel" required minLength={10} maxLength={16} placeholder="+91 98765 43210" />
                </label>
              </div>

              <button className="membership-terms-trigger" type="button" onClick={() => setTermsOpen(true)}>
                <span><Icon name="shield" />Read carefully: membership terms & refund policy</span>
                <Icon name="arrow" />
              </button>

              <label className={termsViewed ? "membership-consent is-ready" : "membership-consent"}>
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  disabled={!termsViewed}
                  onChange={(event) => setTermsAccepted(event.currentTarget.checked)}
                />
                <span>I have read and accept the membership terms, website Terms and Conditions, and Cancellation and Refund Policy.</span>
              </label>
              {!termsViewed && <p className="membership-consent-hint">Open and review the terms above to enable acceptance.</p>}

              <fieldset className="membership-payment-methods" disabled={!termsAccepted || submitting}>
                <legend>Choose a payment method</legend>
                <div className="membership-payment-options">
                  {paymentMethods.map((method) => (
                    <label className={paymentMethod === method.id ? "membership-payment-option is-selected" : "membership-payment-option"} key={method.id}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={paymentMethod === method.id}
                        onChange={() => setPaymentMethod(method.id)}
                      />
                      <span className="membership-method-mark">{method.mark}</span>
                      <strong>{method.title}</strong>
                    </label>
                  ))}
                </div>
                <p className="membership-demo-note">Demo mode · No card or UPI credentials are collected and no money moves.</p>
                <button className="button button-dark membership-pay-button" type="submit" disabled={!termsAccepted || !paymentMethod || submitting}>
                  {submitting ? "Creating demo order…" : "Complete demo payment · " + formatRupees(total)}
                  {!submitting && <Icon name="arrow" />}
                </button>
              </fieldset>
              {error && <p className="membership-checkout-error" role="alert">{error}</p>}
            </form>
          </>
        )}
      </aside>

      {termsOpen && (
        <div className="membership-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setTermsOpen(false); }}>
          <section className="membership-terms-dialog" role="dialog" aria-modal="true" aria-labelledby="membership-terms-title" aria-describedby="membership-terms-intro">
            <header className="membership-terms-header">
              <div>
                <span className="eyebrow">PLEASE READ BEFORE PAYMENT</span>
                <h2 id="membership-terms-title">Membership terms & conditions</h2>
              </div>
              <button className="membership-modal-close" type="button" onClick={() => setTermsOpen(false)} aria-label="Close membership terms">
                <Icon name="close" />
              </button>
            </header>
            <div className="membership-terms-scroll">
              <p id="membership-terms-intro" className="membership-terms-intro">
                Review the selected {plan.name} membership before continuing. The approved membership schedule issued for your plan controls its covered members, limits and benefits.
              </p>
              {membershipTerms.map((section) => (
                <article className="membership-terms-section" key={section.title}>
                  <h3>{section.title}</h3>
                  <p>{section.body}</p>
                </article>
              ))}
              <div className="membership-terms-policy-links">
                <Link href="/terms-and-conditions">Full website Terms and Conditions <Icon name="arrow" /></Link>
                <Link href="/cancellation-and-refund-policy">Full Cancellation and Refund Policy <Icon name="arrow" /></Link>
              </div>
            </div>
            <footer className="membership-terms-footer">
              <span>Closing this window does not accept the terms. You can accept using the checkbox on the plan page.</span>
              <button className="button button-dark" type="button" onClick={() => { setTermsViewed(true); setTermsOpen(false); }}>
                Done reading <Icon name="check" />
              </button>
            </footer>
          </section>
        </div>
      )}
    </>
  );
}
