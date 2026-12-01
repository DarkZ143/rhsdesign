import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CareIcon, Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { aboutHeroPhoto, aboutSections, policyPages } from "@/lib/site-content";

const pageSlugs = ["about", ...policyPages.map(({ slug }) => slug)];

export function generateStaticParams() {
  return pageSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = policyPages.find((item) => item.slug === slug);
  if (page) return { title: page.title, description: page.intro };
  if (slug === "about") {
    return {
      title: "About Restore Health Services",
      description: "Learn about Restore Health Services, our mission and our approach to connected healthcare.",
    };
  }
  return {};
}

export default function InformationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <InformationPageContent params={params} />
    </Suspense>
  );
}

async function InformationPageContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "about") {
    return (
      <main id="main-content" className="inner-page">
        <section className="inner-hero">
          <div className="site-container inner-hero-grid">
            <div className="inner-hero-copy">
              <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>About us</span></div>
              <span className="eyebrow eyebrow-pill"><span className="eyebrow-dot" />ABOUT RESTORE HEALTH SERVICES</span>
              <h1>Healthcare that puts <span>people first.</span></h1>
              <p>
                We’re building a simpler, more connected way to find healthcare
                services and feel supported through every next step.
              </p>
              <Link href="/services/contact-us" className="button button-dark">
                Connect with us <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="about-visual">
              <Image
                className="about-visual-photo"
                src={aboutHeroPhoto.src}
                alt={aboutHeroPhoto.alt}
                fill
                sizes="(max-width: 800px) 100vw, 45vw"
                quality={80}
                preload
              />
              <div className="about-visual-shade" aria-hidden="true" />
              <span className="about-visual-label">CARE THAT FEELS PERSONAL</span>
              <div className="about-visual-copy">
                <span>RESTORE HEALTH SERVICES</span>
                <p>Connected care.<br /><strong>Closer to you.</strong></p>
              </div>
              <a href={aboutHeroPhoto.source} target="_blank" rel="noreferrer" className="about-photo-credit">
                Photo: {aboutHeroPhoto.photographer} / Unsplash
              </a>
              <div className="about-visual-orbit" />
            </div>
          </div>
        </section>
        <section className="section about-story-section">
          <div className="site-container about-story-grid">
            <Reveal className="about-story-intro">
              <span className="eyebrow">WHO WE ARE</span>
              <h2>Care works better when it <span>connects.</span></h2>
              <p>
                Restore Health Services helps people explore consultations, diagnostics, medicines and plan support through a simpler experience. We bring useful service information closer and help people understand what to check before deciding.
              </p>
              <div className="about-story-signoff">
                <span className="about-story-mark"><CareIcon name="heart" /></span>
                <span><strong>People first</strong><small>Clear information. Personal support.</small></span>
              </div>
            </Reveal>
            <div className="about-story-cards">
              {aboutSections.map((section, index) => (
                <Reveal delay={index * 0.04} key={section.title}>
                  <article className="about-story-card">
                    <div className="about-story-card-top">
                      <span className="about-story-count">0{index + 1}</span>
                      <span className="about-story-card-dot" aria-hidden="true" />
                    </div>
                    <div>
                      <h3>{section.title}</h3>
                      <p>{section.body}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section className="section about-services-section">
          <div className="site-container">
            <Reveal className="section-heading section-heading-row">
              <div>
                <span className="eyebrow">WHAT WE BRING TOGETHER</span>
                <h2>Support for different moments in your health journey.</h2>
              </div>
              <p>
                The right next step can look different for everyone. Explore the services and plan details that match the kind of support you are looking for.
              </p>
            </Reveal>
            <div className="benefit-grid">
              <Reveal>
                <article className="benefit-card about-service-card">
                  <span className="benefit-icon"><CareIcon name="doctor" /></span>
                  <h3>Talk with a doctor</h3>
                  <p>Explore online consultations, available specialties and appointment options.</p>
                  <Link className="text-link" href="/services/online-doctor-consultation">
                    Doctor consultations <Icon name="arrow" />
                  </Link>
                </article>
              </Reveal>
              <Reveal delay={0.05}>
                <article className="benefit-card about-service-card">
                  <span className="benefit-icon benefit-icon-green"><CareIcon name="flask" /></span>
                  <h3>Explore diagnostics</h3>
                  <p>Find out about blood test options, sample collection and digital reports.</p>
                  <Link className="text-link" href="/services/blood-test">
                    Blood tests <Icon name="arrow" />
                  </Link>
                </article>
              </Reveal>
              <Reveal delay={0.1}>
                <article className="benefit-card about-service-card">
                  <span className="benefit-icon benefit-icon-sun"><CareIcon name="shield" /></span>
                  <h3>Review plans and protection</h3>
                  <p>Compare membership details and check the terms for Hospicash or accident cover.</p>
                  <Link className="text-link" href="/membership/custom-membership">
                    Explore memberships <Icon name="arrow" />
                  </Link>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
        <section className="site-container service-cta-wrap">
          <div className="final-cta">
            <div className="final-cta-icon"><Image src="/logo.png" alt="Restore Health Services" width={55} height={55} /></div>
            <div><span className="eyebrow eyebrow-light">YOUR HEALTH JOURNEY</span><h2>Let’s make care easier to reach.</h2><p>Find support that works for you and your family.</p></div>
            <Link href="/services/contact-us" className="button button-mint">Get in touch <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      </main>
    );
  }

  const page = policyPages.find((item) => item.slug === slug);
  if (!page) notFound();

  return (
    <main id="main-content" className="inner-page policy-page">
      <section className="inner-hero policy-hero">
        <div className="site-container">
          <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>{page.title}</span></div>
          <span className="eyebrow eyebrow-pill"><span className="eyebrow-dot" />{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
          {page.updated && <span className="policy-updated">Last updated: {page.updated}</span>}
        </div>
      </section>
      <section className="site-container legal-content">
        <div className="legal-toc">
          <span className="eyebrow">ON THIS PAGE</span>
          {page.sections.map((section, index) => (
            <a href={"#policy-section-" + index} key={section.title}>{section.title}</a>
          ))}
        </div>
        <div className="legal-sections">
          {page.sections.map((section, index) => (
            <Reveal key={section.title}>
              <article id={"policy-section-" + index} className="legal-section">
                <span className="legal-index">0{index + 1}</span>
                <div><h2>{section.title}</h2><p>{section.body}</p></div>
              </article>
            </Reveal>
          ))}
          <div className="legal-contact-note">
            <strong>Need more information?</strong>
            <p>Contact the Restore Health Services team and we’ll help you find the right person to speak with.</p>
            <Link href="/services/contact-us" className="text-link">Contact us <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function PageLoadingFallback() {
  return (
    <main id="main-content" className="inner-page" aria-busy="true">
      <div className="site-container">
        <p role="status">Loading page…</p>
      </div>
    </main>
  );
}
