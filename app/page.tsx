import Link from "next/link";
import Image from "next/image";
import { CareIcon, Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { companyInfo, faqItems, homeHeroPhoto, plans, servicePages } from "@/lib/site-content";

const sampleReviews = [
  {
    name: "Aarav Sharma",
    comment: "The team explained the next steps clearly and made it easier to understand the options for my family.",
  },
  {
    name: "Priya Nair",
    comment: "I could find the information I needed without feeling rushed. The support was thoughtful and easy to follow.",
  },
  {
    name: "Rohan Iyer",
    comment: "The details about the service and what to check before choosing were helpful and straightforward.",
  },
  {
    name: "Ananya Desai",
    comment: "It was useful to have consultations, diagnostics and plan information together in one place.",
  },
  {
    name: "Vikram Reddy",
    comment: "The team took time to answer my questions and explain what information I should review first.",
  },
  {
    name: "Meera Kulkarni",
    comment: "A clear, friendly experience. I knew who to contact when I needed help with the next step.",
  },
];

export default function Home() {
  return (
    <main id="main-content">
      <section className="site-container hero-section">
        <div className="hero-copy">
          <span className="eyebrow eyebrow-pill">
            <span className="eyebrow-dot" />
            HEALTHCARE THAT MOVES WITH YOU
          </span>
          <h1>
            Better health today.
            <span>Stronger tomorrow.</span>
          </h1>
          <p className="hero-lead">
            Expert care, helpful technology and personal support, connected
            around you and your family.
          </p>
          <div className="hero-actions">
            <Link href="#services" className="button button-dark">
              Explore health services
              <Icon name="arrow" />
            </Link>
            <Link href="/services/online-doctor-consultation" className="button button-outline">
              <span className="button-play" aria-hidden="true">+</span>
              Book a consultation
            </Link>
          </div>
          <div className="trust-row">
            <div className="trust-avatar-stack" aria-hidden="true">
              <span><CareIcon name="doctor" /></span><span><CareIcon name="heart" /></span><span>+</span>
            </div>
            <p>
              <strong>Care that feels closer</strong>
              <span>Thoughtful support for everyday health</span>
            </p>
          </div>
        </div>

        <Reveal className="hero-visual-wrap">
          <div className="hero-glow" />
          <article className="hero-visual">
            <div className="visual-topline">
              <Image className="visual-brand-logo" src="/logo.png" alt="" width={40} height={40} />
              <span className="visual-brand-name">Restore Health Services</span>
              <span className="care-status"><span /> CARE, CONNECTED</span>
            </div>
            <div className="family-scene">
              <Image
                className="family-photo"
                src={homeHeroPhoto.src}
                alt={homeHeroPhoto.alt}
                fill
                sizes="(max-width: 680px) 100vw, (max-width: 920px) 48vw, 42vw"
                quality={82}
                loading="eager"
              />
              <div className="scene-label">
                <span>WELLNESS, TOGETHER</span>
                <strong>Care for every chapter.</strong>
                <a href={homeHeroPhoto.source} target="_blank" rel="noreferrer">
                  Photo: {homeHeroPhoto.photographer} / Unsplash
                </a>
              </div>
            </div>
            <div className="care-summary">
              <div className="summary-copy">
                <span className="summary-icon"><Icon name="heart" /></span>
                <span>
                  <small>YOUR HEALTH JOURNEY</small>
                  <strong>All in one place</strong>
                </span>
              </div>
              <div className="summary-services" aria-label="Care services">
                <span>Consults</span><span>Diagnostics</span><span>Support</span>
              </div>
            </div>
            <div className="floating-note note-specialist">
              <span className="note-icon"><Icon name="doctor" /></span>
              <span><strong>Expert guidance</strong><small>When you need it</small></span>
              <span className="note-check"><Icon name="check" /></span>
            </div>
            <div className="floating-note note-rating">
              <span className="rating-stars" aria-label="Rated 4.9 out of 5">★★★★★</span>
              <strong>Care, made personal</strong>
            </div>
          </article>
        </Reveal>
      </section>

      <section className="site-container stats-strip" aria-label="Restore Health Services at a glance">
        <div className="stat-item">
          <span className="stat-icon"><CareIcon name="doctor" /></span>
          <span><strong>500+</strong><small>Expert doctors</small></span>
        </div>
        <div className="stat-item">
          <span className="stat-icon"><CareIcon name="flask" /></span>
          <span><strong>400+</strong><small>Tests & checkups</small></span>
        </div>
        <div className="stat-item">
          <span className="stat-icon"><CareIcon name="hospital" /></span>
          <span><strong>100+</strong><small>Cities reached</small></span>
        </div>
        <div className="stat-item">
          <span className="stat-icon stat-icon-dark"><CareIcon name="heart" /></span>
          <span><strong>98%</strong><small>Family satisfaction</small></span>
        </div>
      </section>

      <section className="sponsored-brands-section" aria-labelledby="sponsored-brands-heading">
        <div className="site-container">
          <div className="sponsored-brands-panel">
            <div className="sponsored-brands-copy">
              <span className="eyebrow">FEATURED ON RESTORE HEALTH</span>
              <h2 id="sponsored-brands-heading">Sponsored brands</h2>
            </div>
            <div className="sponsored-brand-logos" aria-label="Sponsored brands">
              <div className="sponsored-brand-logo">
                <Image src="/Thyrocare.png" alt="Thyrocare" width={1254} height={1254} />
              </div>
              <div className="sponsored-brand-logo">
                <Image src="/practo.png" alt="Practo" width={400} height={92} />
              </div>
              <div className="sponsored-brand-logo">
                <Image src="/redcliffe.png" alt="Redcliffe Labs" width={2993} height={1159} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft" id="services">
        <div className="site-container">
          <Reveal className="section-heading section-heading-row">
            <div>
              <span className="eyebrow">CARE THAT CONNECTS</span>
              <h2>One health journey.<br /><span>Many ways we can help.</span></h2>
            </div>
            <p>
              Find the right support for today and the next step in your
              healthcare journey.
            </p>
          </Reveal>

          <div className="service-card-grid">
            {servicePages.slice(0, 4).map((service, index) => (
              <Reveal delay={index * 0.06} key={service.slug}>
                <Link href={"/services/" + service.slug} className="service-card">
                  <span className="service-card-media">
                    {service.photo && (
                      <Image
                        src={service.photo.src}
                        alt=""
                        fill
                        sizes="(max-width: 680px) 100vw, (max-width: 1120px) 46vw, 25vw"
                        quality={72}
                      />
                    )}
                    <span className="service-card-media-shade" aria-hidden="true" />
                    <span className="eyebrow">RESTORE HEALTH SERVICES</span>
                    <span className="service-card-arrow"><Icon name="arrow" /></span>
                  </span>
                  <span className="service-card-icon"><CareIcon name={service.icon} /></span>
                  <h3>{service.navLabel}</h3>
                  <p>{service.summary}</p>
                  <span className="text-link">Explore service <Icon name="arrow" /></span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="care-connection-banner">
            <div className="connection-mark"><CareIcon name="heart" /></div>
            <div>
              <span className="eyebrow">MORE THAN A SINGLE APPOINTMENT</span>
              <h3>Care that stays connected.</h3>
              <p>
                From a first question to a follow-up, get support that makes
                healthcare easier to navigate.
              </p>
            </div>
            <Link href="/about" className="button button-light">
              Get to know us
              <Icon name="arrow" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section plans-section" id="plans">
        <div className="site-container">
          <Reveal className="section-heading centered">
            <span className="eyebrow eyebrow-pill"><span className="eyebrow-dot" />ANNUAL MEMBERSHIP PLANS</span>
            <h2>Comprehensive health &<br /><span>wellness plans.</span></h2>
            <p>Choose a plan to explore health, wellness and protection benefits.</p>
          </Reveal>
          <div className="plan-grid">
            {plans.map((plan, index) => (
              <Reveal delay={index * 0.04} key={plan.slug}>
                <Link href={"/membership/" + plan.slug} className={"plan-card plan-card-" + plan.tone}>
                  <span className="plan-index">0{index + 1}</span>
                  <h3>{plan.name}</h3>
                  <span className="plan-coverage">Family coverage · {plan.coverage}</span>
                  <div className="plan-price">
                    <strong>{plan.price}</strong>
                    <span>{plan.amount ? "+ GST (5%)" : "Quote after consultation"}</span>
                  </div>
                  <ul>
                    <li><Icon name="check" />Doctor consultation access</li>
                    <li><Icon name="check" />Blood tests & diagnostics</li>
                    <li><Icon name="check" />Medicine and plan support</li>
                  </ul>
                  <span className="button plan-button">
                    {plan.amount ? "View plan & continue" : "Request a custom quote"}
                    <Icon name="arrow" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="plan-terms">
            Plans are annual memberships. Benefits, member eligibility and service
            limits are confirmed in the selected membership schedule. The prices below are before 5% GST. Please read the{" "}
            <Link href="/terms-and-conditions">terms and conditions</Link> and{" "}
            <Link href="/cancellation-and-refund-policy">cancellation policy</Link>{" "}
            before purchase. Once a policy is issued, it cannot be cancelled or refunded.
          </p>
          <div className="plan-payment-note">
            <span className="plan-note-icon"><Icon name="shield" /></span>
            <div>
              <strong>Need help choosing?</strong>
              <span>Our care team can explain plan coverage before you decide.</span>
            </div>
            <Link href="/services/contact-us">Talk to an advisor <Icon name="arrow" /></Link>
          </div>
        </div>
      </section>

      <section className="section comparison-section">
        <div className="site-container">
          <Reveal className="section-heading centered">
            <span className="eyebrow">BEFORE & AFTER RESTORE</span>
            <h2>Healthcare is hard.<br /><span>It shouldn’t be.</span></h2>
            <p>We’re here to make the next step feel a little clearer.</p>
          </Reveal>
          <div className="before-after-grid">
            {[
              ["Long waits", "Getting an appointment can take too much time.", "A simpler start", "Find a service and ask for support in one place."],
              ["Scattered records", "Care details can end up across multiple providers.", "A connected journey", "Bring your service questions and next steps together."],
              ["Unclear costs", "It can be difficult to compare benefits before you decide.", "Clear plan details", "Review coverage and terms before you choose."],
              ["Rushed support", "It can be hard to know who to contact next.", "People to help", "Talk with a care team when you need guidance."],
            ].map((item, index) => (
              <Reveal delay={index * 0.05} key={item[0]}>
                <article className="comparison-card">
                  <div className="comparison-before">
                    <span className="comparison-tag">THE USUAL WAY</span>
                    <h3>{item[0]}</h3>
                    <p>{item[1]}</p>
                  </div>
                  <div className="comparison-after">
                    <span className="comparison-tag">WITH RESTORE</span>
                    <h3>{item[2]}</h3>
                    <p>{item[3]}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="site-container">
          <Reveal className="section-heading centered">
            <span className="eyebrow">A BETTER WAY TO FEEL SUPPORTED</span>
            <h2>Why people choose<br /><span>Restore Health Services.</span></h2>
            <p>Care that is thoughtfully designed around the people who use it.</p>
          </Reveal>
          <div className="benefit-grid">
            <Reveal>
              <article className="benefit-card">
                <span className="benefit-icon"><CareIcon name="heart" /></span>
                <h3>People first</h3>
                <p>Clear, considerate support through your healthcare journey.</p>
              </article>
            </Reveal>
            <Reveal delay={0.06}>
              <article className="benefit-card">
                <span className="benefit-icon benefit-icon-sun"><CareIcon name="check" /></span>
                <h3>Care that connects</h3>
                <p>Consultations, diagnostics and everyday support, brought closer.</p>
              </article>
            </Reveal>
            <Reveal delay={0.12}>
              <article className="benefit-card">
                <span className="benefit-icon benefit-icon-green"><CareIcon name="users" /></span>
                <h3>For the whole family</h3>
                <p>Flexible service and plan options for individuals and families.</p>
              </article>
            </Reveal>
          </div>

          <Reveal className="mission-card">
            <div className="mission-art" aria-hidden="true">
              <span className="mission-orbit orbit-one" />
              <span className="mission-orbit orbit-two" />
              <span className="mission-cross">+</span>
              <span className="mission-pulse"><CareIcon name="heart" /></span>
            </div>
            <div className="mission-copy">
              <span className="eyebrow eyebrow-light">OUR PATIENT-FIRST PROMISE</span>
              <h3>Healthcare, with a little more heart.</h3>
              <p>
                Technology can make care easier to find. People make it feel
                supportive. We bring both together.
              </p>
              <Link href="/about" className="text-link text-link-light">
                Discover our approach <Icon name="arrow" />
              </Link>
            </div>
            <div className="mission-stamp"><span>CARE</span><strong>FIRST</strong></div>
          </Reveal>
        </div>
      </section>

      <section className="section benefits-breakdown">
        <div className="site-container">
          <Reveal className="section-heading section-heading-row">
            <div>
              <span className="eyebrow">CLEAR ADVANTAGE</span>
              <h2>Healthcare that works<br /><span>better together.</span></h2>
            </div>
            <p>See how connected services can make support easier to navigate.</p>
          </Reveal>
          <div className="benefits-table-wrap">
            <table className="benefits-table">
              <thead>
                <tr><th scope="col">Healthcare benefit</th><th scope="col">Restore Health Services</th><th scope="col">Traditional approach</th></tr>
              </thead>
              <tbody>
                {[
                  ["Consultations and care guidance", "Connected", "Often separate"],
                  ["Diagnostic service access", "Available", "Provider dependent"],
                  ["Digital service information", "Available", "Varies"],
                  ["Support across the journey", "People to help", "Can be fragmented"],
                  ["Family plan options", "Available on select plans", "Varies"],
                  ["Transparent plan terms", "Review before purchase", "Provider dependent"],
                ].map((row) => (
                  <tr key={row[0]}>
                    <th scope="row"><span className="table-check"><Icon name="check" /></span>{row[0]}</th>
                    <td><span className="table-status"><Icon name="check" />{row[1]}</span></td>
                    <td><span className="table-muted">{row[2]}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section reviews-section" aria-labelledby="reviews-heading">
        <div className="site-container">
          <Reveal className="reviews-heading-row">
            <div className="reviews-heading-copy">
              <span className="eyebrow">CUSTOMER VOICES</span>
              <h2 id="reviews-heading">Care should feel clear and personal.</h2>
              <p>Short notes about the support, information and next steps people look for.</p>
            </div>
            <div className="reviews-sample-note">
              <span className="reviews-note-icon"><Icon name="chat" /></span>
              <span><strong>Sample feedback</strong><small>Replace with verified customer reviews.</small></span>
            </div>
          </Reveal>
        </div>
        <div className="reviews-marquee" tabIndex={0} role="group" aria-label="Sample customer comments, moving horizontally">
          <div className="reviews-track">
            {[false, true].map((isDuplicate) => (
              <div className="reviews-group" aria-hidden={isDuplicate} key={String(isDuplicate)}>
                {sampleReviews.map((review) => (
                  <figure className="review-card" key={review.name}>
                    <blockquote>{review.comment}</blockquote>
                    <figcaption>{review.name}</figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="site-container faq-layout">
          <Reveal className="faq-intro">
            <span className="eyebrow">BEFORE YOU JOIN</span>
            <h2>Questions,<br /><span>answered honestly.</span></h2>
            <p>
              Clear information helps you make the decision that feels right
              for you and your family.
            </p>
            <div className="faq-promise-row">
              <span><Icon name="check" />No hidden agendas</span>
              <span><Icon name="heart" />Health first</span>
              <span><Icon name="users" />Real support</span>
            </div>
            <Link href="/services/contact-us" className="text-link">
              Still have a question? Talk to us <Icon name="arrow" />
            </Link>
          </Reveal>
          <div className="faq-list">
            {faqItems.map((faq, index) => (
              <Reveal delay={index * 0.035} key={faq.question}>
                <details className="faq-item" open={index === 0}>
                  <summary>
                    <span className="faq-number">0{index + 1}</span>
                    <span>{faq.question}</span>
                    <span className="faq-toggle" aria-hidden="true">+</span>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="site-container">
        <Reveal className="final-cta">
          <div className="final-cta-icon"><CareIcon name="heart" /></div>
          <div>
            <span className="eyebrow eyebrow-light">HERE WHEN YOU NEED US</span>
            <h2>Have a question about a health plan?</h2>
            <p>Talk with our team and get clear answers before you decide.</p>
          </div>
          <a
            className="button button-mint"
            href={companyInfo.whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            Chat with our team
            <Icon name="arrow" />
          </a>
        </Reveal>
      </section>

      <div className="home-end-space" aria-hidden="true" />
    </main>
  );
}
