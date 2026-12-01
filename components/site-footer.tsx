import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { Icon } from "@/components/icon";
import { companyInfo, servicePages } from "@/lib/site-content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <BrandLogo />
            <p>
              Thoughtful healthcare access for individuals and families, with
              connected support across consultations, diagnostics and everyday care.
            </p>
            <a className="footer-contact-line" href={companyInfo.phoneHref}>
              <span className="footer-icon"><Icon name="phone" /></span>
              <span>
                <small>Care team</small>
                <strong>{companyInfo.phone}</strong>
              </span>
            </a>
            <a className="footer-contact-line" href={companyInfo.emailHref}>
              <span className="footer-icon"><Icon name="email" /></span>
              <span>
                <small>Email us</small>
                <strong>{companyInfo.email}</strong>
              </span>
            </a>
          </div>

          <div className="footer-link-column">
            <h2>Healthcare</h2>
            {servicePages.slice(0, 4).map((service) => (
              <Link href={"/services/" + service.slug} key={service.slug}>
                {service.navLabel}
              </Link>
            ))}
            <Link href="/services/personal-accident-covered">Accident cover</Link>
            <Link href="/services/certificate">Certification</Link>
          </div>

          <div className="footer-link-column">
            <h2>Explore</h2>
            <Link href="/">Home</Link>
            <Link href="/about">About Restore Health Services</Link>
            <Link href="/services/contact-us">Contact us</Link>
            <Link href="/terms-and-conditions">Terms and conditions</Link>
            <Link href="/privacy-policy">Privacy information</Link>
            <Link href="/cancellation-and-refund-policy">Cancellation and refunds</Link>
          </div>

          <div className="footer-office">
            <span className="eyebrow">REGISTERED OFFICE</span>
            <h2>{companyInfo.name}</h2>
            <p>{companyInfo.address}</p>
            <p className="office-identifiers">
              <span><strong>CIN</strong> {companyInfo.cin}</span>
              <span><strong>GSTIN</strong> {companyInfo.gstin}</span>
            </p>
            <a
              className="button button-light footer-whatsapp"
              href={companyInfo.whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              Message our team
              <Icon name="arrow" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Restore Health Services. All rights reserved.</p>
          <p>Healthcare technology for modern India.</p>
        </div>
      </div>
    </footer>
  );
}
