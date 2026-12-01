import Link from "next/link";
import Image from "next/image";
import { CareIcon, Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { companyInfo, contactHeroPhoto, type ServiceContent } from "@/lib/site-content";

function ContactPage() {
  return (
    <main id="main-content" className="inner-page">
      <section className="inner-hero contact-hero">
        <div className="site-container inner-hero-grid">
          <div className="inner-hero-copy">
            <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>Contact us</span></div>
            <span className="eyebrow eyebrow-pill"><span className="eyebrow-dot" />HERE WHEN YOU NEED US</span>
            <h1>Let’s talk about <span>your health.</span></h1>
            <p>
              Questions about a plan, diagnostic service or consultation?
              Our team is here to help you find the right next step.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href={companyInfo.whatsapp} target="_blank" rel="noreferrer">
                Connect on WhatsApp <Icon name="arrow" />
              </a>
              <a className="button button-outline" href={companyInfo.phoneHref}>
                <Icon name="phone" /> {companyInfo.phone}
              </a>
            </div>
          </div>
          <div className="contact-hero-aside">
            <Image
              className="contact-hero-photo"
              src={contactHeroPhoto.src}
              alt={contactHeroPhoto.alt}
              fill
              sizes="(max-width: 800px) 100vw, 45vw"
              quality={80}
              preload
            />
            <div className="contact-photo-shade" aria-hidden="true" />
            <span className="contact-aside-icon"><CareIcon name="heart" /></span>
            <span className="eyebrow">PERSONAL SUPPORT</span>
            <h2>A real person can help you find your way.</h2>
            <p>Reach out by phone, WhatsApp or email and tell us what you need.</p>
            <div className="contact-aside-hours"><span className="online-dot" /> Care team support</div>
            <a href={contactHeroPhoto.source} target="_blank" rel="noreferrer" className="contact-photo-credit">
              Photo: {contactHeroPhoto.photographer} / Unsplash
            </a>
          </div>
        </div>
      </section>

      <section className="site-container contact-content">
        <div className="contact-details">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>We’re listening.</h2>
          <p className="contact-intro">For service questions or complaints, contact the team that can best help.</p>
          <a className="contact-detail-card" href={companyInfo.emailHref}>
            <span className="contact-detail-icon"><Icon name="email" /></span>
            <span><small>General support</small><strong>{companyInfo.email}</strong></span>
            <Icon name="arrow" className="contact-detail-arrow" />
          </a>
          <a className="contact-detail-card" href={companyInfo.phoneHref}>
            <span className="contact-detail-icon"><Icon name="phone" /></span>
            <span><small>Care team</small><strong>{companyInfo.phone}</strong></span>
            <Icon name="arrow" className="contact-detail-arrow" />
          </a>
          <a className="contact-detail-card" href={"mailto:" + companyInfo.issuanceEmail}>
            <span className="contact-detail-icon"><Icon name="certificate" /></span>
            <span><small>Policy issuance</small><strong>{companyInfo.issuanceEmail}</strong></span>
            <Icon name="arrow" className="contact-detail-arrow" />
          </a>
          <a className="contact-detail-card" href={companyInfo.secondaryPhoneHref}>
            <span className="contact-detail-icon"><Icon name="phone" /></span>
            <span><small>Additional support</small><strong>{companyInfo.secondaryPhone}</strong></span>
            <Icon name="arrow" className="contact-detail-arrow" />
          </a>
          <div className="contact-address-card">
            <span className="contact-detail-icon"><Icon name="location" /></span>
            <span><small>Registered office</small><strong>{companyInfo.address}</strong></span>
          </div>
        </div>
        <Reveal><ContactForm /></Reveal>
      </section>
      <section className="section contact-preparation-section">
        <div className="site-container">
          <Reveal className="section-heading centered">
            <span className="eyebrow">BEFORE YOU GET IN TOUCH</span>
            <h2>Help us understand what you need.</h2>
            <p>A few relevant details can help the team direct your enquiry to the right place.</p>
          </Reveal>
          <div className="benefit-grid">
            <Reveal>
              <article className="benefit-card">
                <span className="benefit-icon"><CareIcon name="check" /></span>
                <h3>Name the service</h3>
                <p>Tell us whether your question is about a consultation, blood test, medicine, membership or protection plan.</p>
              </article>
            </Reveal>
            <Reveal delay={0.05}>
              <article className="benefit-card">
                <span className="benefit-icon benefit-icon-green"><Icon name="location" /></span>
                <h3>Share your general location</h3>
                <p>Your city or PIN code can help the team check whether a service may be available in your area.</p>
              </article>
            </Reveal>
            <Reveal delay={0.1}>
              <article className="benefit-card">
                <span className="benefit-icon benefit-icon-sun"><Icon name="chat" /></span>
                <h3>Choose how we can reply</h3>
                <p>Include a phone number or email address where the team can follow up about your question.</p>
              </article>
            </Reveal>
          </div>
          <p className="contact-sensitive-note">
            Please do not send medical records, identity documents or other sensitive information through a general enquiry. If more information is needed, the team can guide you on an appropriate way to share it.
          </p>
        </div>
      </section>
    </main>
  );
}

export function ServicePage({ service }: { service: ServiceContent }) {
  const serviceGuide = service.guide;
  const isAccidentCover = service.slug === "personal-accident-covered";

  return (
    <main
      id="main-content"
      className={isAccidentCover ? "inner-page service-detail-page accident-cover-page" : "inner-page service-detail-page"}
    >
      <section className={isAccidentCover ? "inner-hero accident-cover-hero" : "inner-hero"}>
        <div className="site-container inner-hero-grid">
          <div className="inner-hero-copy">
            <div className="breadcrumbs">
              <Link href="/">Home</Link><span>/</span><span>{service.navLabel}</span>
            </div>
            <span className="eyebrow eyebrow-pill"><span className="eyebrow-dot" />{service.eyebrow}</span>
            <h1>{service.title}</h1>
            <p>{service.summary}</p>
            <div className="hero-actions">
              <a
                className="button button-dark"
                href={"https://wa.me/919205456671?text=" + encodeURIComponent("Hello Restore Health Services, I would like to know more about " + service.navLabel + ".")}
                target="_blank"
                rel="noreferrer"
              >
                {service.cta} <Icon name="arrow" />
              </a>
              <Link href="/services/contact-us" className="button button-outline">
                Talk to our team
              </Link>
            </div>
            {isAccidentCover && (
              <div className="accident-cover-highlights" aria-label="Accident cover details to review">
                <span><Icon name="check" />Eligibility varies by plan</span>
                <span><Icon name="check" />Check limits and exclusions</span>
              </div>
            )}
          </div>
          <div
            className={
              service.photo
                ? isAccidentCover
                  ? "service-hero-visual has-photo accident-cover-visual"
                  : "service-hero-visual has-photo"
                : service.slug === "certificate"
                  ? "service-hero-visual has-certificate"
                  : "service-hero-visual"
            }
          >
            {service.slug === "certificate" && (
              <Image
                className="service-certificate-image"
                src="/certificate.png"
                alt="Startup India certificate of recognition for Restore Health Services"
                fill
                sizes="(max-width: 800px) 100vw, 45vw"
                loading="eager"
              />
            )}
            {service.photo && (
              <>
                <Image
                  className="service-hero-photo"
                  src={service.photo.src}
                  alt={service.photo.alt}
                  fill
                  sizes="(max-width: 800px) 100vw, 45vw"
                  quality={80}
                  preload
                />
                <div className="service-photo-shade" aria-hidden="true" />
                {isAccidentCover && (
                  <span className="accident-photo-tag"><Icon name="hospital" /> HOSPITAL RECOVERY</span>
                )}
                {service.photo.source && service.photo.photographer && (
                  <a
                    className="service-photo-credit"
                    href={service.photo.source}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Photo: {service.photo.photographer} / Unsplash
                  </a>
                )}
              </>
            )}
            <div className="service-orbit service-orbit-one" />
            <div className="service-orbit service-orbit-two" />
            <div className="service-hero-icon"><CareIcon name={service.icon} /></div>
            <span className="service-visual-caption">{service.eyebrow}</span>
            <div className="service-visual-facts">
              {service.facts.map((fact, index) => (
                <span key={fact}><i>0{index + 1}</i>{fact}</span>
              ))}
            </div>
            <span className="service-spark spark-one">✦</span>
            <span className="service-spark spark-two">✳</span>
          </div>
        </div>
      </section>

      <section className={isAccidentCover ? "section service-detail-section accident-cover-details" : "section service-detail-section"}>
        <div className="site-container">
          <Reveal className="section-heading centered">
            {isAccidentCover ? (
              <>
                <span className="eyebrow">WHAT TO CHECK FIRST</span>
                <h2>Know the details before you choose.</h2>
                <p>Review covered members, benefits and claim conditions in the written schedule.</p>
              </>
            ) : (
              <>
                <span className="eyebrow">WHAT YOU CAN EXPECT</span>
                <h2>Support at every <span>step.</span></h2>
                <p>We make it easier to understand the service and get help when you need it.</p>
              </>
            )}
          </Reveal>
          <div className="service-feature-grid">
            {service.features.map((feature, index) => (
              <Reveal delay={index * 0.06} key={feature.title}>
                <article className="service-feature-card">
                  <span className="feature-icon"><CareIcon name={feature.icon} /></span>
                  <span className="feature-index">0{index + 1}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {serviceGuide && (
        <section className={isAccidentCover ? "section service-guide-section accident-cover-guide" : "section service-guide-section"}>
          <div className="site-container">
            <Reveal className="section-heading section-heading-row">
              <div>
                <span className="eyebrow">PLAN YOUR NEXT STEP</span>
                <h2>{serviceGuide.title}</h2>
              </div>
              <p>{serviceGuide.intro}</p>
            </Reveal>
            <div className="service-guide-layout">
              <div className="service-guide-steps">
                {serviceGuide.steps.map((step, index) => (
                  <Reveal delay={index * 0.05} key={step.title}>
                    <article className="service-guide-step">
                      <span className="service-guide-index">0{index + 1}</span>
                      <h3>{step.title}</h3>
                      <p>{step.body}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
              <aside className="service-guide-notes">
                <span className="eyebrow">KEEP IN MIND</span>
                <ul>
                  {serviceGuide.notes.map((note) => (
                    <li key={note}><Icon name="check" />{note}</li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </section>
      )}

      {(service.slug === "hospicase" || isAccidentCover) && (
        <section className={isAccidentCover ? "site-container policy-callout accident-cover-policy" : "site-container policy-callout"}>
          <span className="policy-callout-icon"><CareIcon name="shield" /></span>
          <div>
            <strong>Please review the plan terms before purchase.</strong>
            <p>Once a policy has been issued, it cannot be cancelled or refunded. Read the full policy before you decide.</p>
          </div>
          <Link href="/cancellation-and-refund-policy">Read policy <Icon name="arrow" /></Link>
        </section>
      )}

      {service.slug === "certificate" && (
        <section className="section credential-section">
          <div className="site-container">
            <Reveal className="section-heading section-heading-row">
              <div><span className="eyebrow">OFFICIAL CREDENTIALS</span><h2>Transparency, <span>made accessible.</span></h2></div>
              <p>Preview the supplied company registration and certification documents.</p>
            </Reveal>
            <div className="credential-cards">
              {service.features.map((feature) => (
                <article className="credential-card" key={feature.title}>
                  <span className="feature-icon"><CareIcon name={feature.icon} /></span>
                  <span className="eyebrow">RESTORE HEALTH SERVICES</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                  <div className="credential-card-actions">
                    {feature.document && (
                      <a href={feature.document} target="_blank" rel="noreferrer">
                        Preview certificate <Icon name="arrow" />
                      </a>
                    )}
                    <Link href="/services/contact-us">Request a copy <Icon name="arrow" /></Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="site-container service-cta-wrap">
        <Reveal className="final-cta">
          <div className="final-cta-icon"><CareIcon name={service.icon} /></div>
          <div>
            <span className="eyebrow eyebrow-light">HERE TO HELP</span>
            <h2>{isAccidentCover ? "Questions before choosing a cover?" : "Want to know if this is right for you?"}</h2>
            <p>{isAccidentCover ? "Talk with our team about eligibility, benefits and the policy details to review." : "Talk with our team about availability, eligibility and next steps."}</p>
          </div>
          <Link href="/services/contact-us" className="button button-mint">
            {isAccidentCover ? "Ask about accident cover" : "Contact our team"} <Icon name="arrow" />
          </Link>
        </Reveal>
      </section>
    </main>
  );
}

export function ContactServicePage() {
  return <ContactPage />;
}
