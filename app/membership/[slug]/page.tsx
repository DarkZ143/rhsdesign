import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Icon } from "@/components/icon";
import { MembershipCheckout } from "@/components/membership-checkout";
import { plans } from "@/lib/site-content";

export function generateStaticParams() {
  return plans.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const plan = plans.find((item) => item.slug === slug);
  if (!plan) return {};

  return {
    title: plan.name + " membership",
    description: plan.summary,
  };
}

export default function MembershipPlanPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <MembershipPlanContent params={params} />
    </Suspense>
  );
}

async function MembershipPlanContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plan = plans.find((item) => item.slug === slug);
  if (!plan) notFound();

  return (
    <main id="main-content" className="membership-page">
      <section className="membership-product-hero">
        <div className="site-container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>/</span><Link href="/#plans">Membership plans</Link><span>/</span><span>{plan.name}</span>
          </nav>
          <div className="membership-product-grid">
            <div className="membership-product-details">
              <span className="eyebrow eyebrow-pill"><span className="eyebrow-dot" />ANNUAL HEALTH MEMBERSHIP</span>
              <h1>{plan.name}<span>{plan.price}</span></h1>
              <p className="membership-product-summary">{plan.summary}</p>

              <div className="membership-plan-facts">
                <div>
                  <span className="membership-fact-icon"><Icon name="users" /></span>
                  <span><small>COVERED MEMBERS</small><strong>{plan.coverage}</strong></span>
                </div>
                <div>
                  <span className="membership-fact-icon membership-fact-icon-gold"><Icon name="clock" /></span>
                  <span><small>MEMBERSHIP</small><strong>Annual plan</strong></span>
                </div>
              </div>

              <div className="membership-benefits-block">
                <span className="eyebrow">WHAT THIS MEMBERSHIP CAN CONNECT</span>
                <h2>One plan. Clear next steps.</h2>
                <ul className="membership-benefit-list">
                  {plan.benefits.map((benefit) => (
                    <li key={benefit}><span><Icon name="check" /></span>{benefit}</li>
                  ))}
                </ul>
                <p className="membership-schedule-note">
                  The issued schedule is the source of truth for covered members, benefits, limits, eligibility and exclusions. Ask our team to confirm it before you purchase.
                </p>
              </div>

              <div className="membership-product-assurance">
                <span className="membership-assurance-icon"><Icon name="shield" /></span>
                <p><strong>Know before you pay.</strong><span>Plan price, 5% GST, covered members and current refund terms are shown in checkout.</span></p>
              </div>
            </div>

            <MembershipCheckout plan={plan} />
          </div>
          <div className="membership-step-row" aria-label="Membership checkout steps">
            <span className="is-current"><i>01</i>Review plan</span><span><i>02</i>Accept terms</span><span><i>03</i>Demo payment</span><span><i>04</i>Order ID</span>
          </div>
        </div>
      </section>
    </main>
  );
}

function PageLoadingFallback() {
  return (
    <main id="main-content" className="membership-page" aria-busy="true">
      <section className="membership-product-hero">
        <div className="site-container">
          <p role="status">Loading membership plan…</p>
        </div>
      </section>
    </main>
  );
}
