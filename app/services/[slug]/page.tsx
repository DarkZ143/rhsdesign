import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ContactServicePage, ServicePage } from "@/components/service-page";
import { servicePages } from "@/lib/site-content";

const contactSlug = "contact-us";

export function generateStaticParams() {
  return [...servicePages.map(({ slug }) => ({ slug })), { slug: contactSlug }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = servicePages.find((item) => item.slug === slug);

  if (service) {
    return { title: service.navLabel, description: service.summary };
  }

  if (slug === contactSlug) {
    return {
      title: "Contact us",
      description: "Contact the Restore Health Services care team for help with health plans and services.",
    };
  }

  return {};
}

export default function ServiceRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <ServiceRouteContent params={params} />
    </Suspense>
  );
}

async function ServiceRouteContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === contactSlug) return <ContactServicePage />;
  const service = servicePages.find((item) => item.slug === slug);
  if (!service) notFound();

  return <ServicePage service={service} />;
}

function PageLoadingFallback() {
  return (
    <main id="main-content" className="inner-page" aria-busy="true">
      <div className="site-container">
        <p role="status">Loading service…</p>
      </div>
    </main>
  );
}
