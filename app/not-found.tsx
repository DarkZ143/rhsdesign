import Link from "next/link";
import { Icon } from "@/components/icon";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found-page">
      <section className="site-container not-found-card">
        <div className="not-found-art" aria-hidden="true">
          <span className="not-found-orbit not-found-orbit-one" />
          <span className="not-found-orbit not-found-orbit-two" />
          <span className="not-found-cross">+</span>
          <span className="not-found-number">404</span>
        </div>
        <div className="not-found-copy">
          <span className="eyebrow eyebrow-pill"><span className="eyebrow-dot" />A SMALL DETOUR</span>
          <h1>This page took<br /><span>a wrong turn.</span></h1>
          <p>The link may have changed, but our care team is easy to find.</p>
          <div className="hero-actions">
            <Link href="/" className="button button-dark">Back to home <Icon name="arrow" /></Link>
            <Link href="/services/contact-us" className="button button-outline">Contact our team</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
