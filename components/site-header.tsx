"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { Icon } from "@/components/icon";
import { companyInfo, servicePages } from "@/lib/site-content";

const primaryLinks = [
  { label: "Accident cover", href: "/services/personal-accident-covered" },
  { label: "Certification", href: "/services/certificate" },
  { label: "Contact", href: "/services/contact-us" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const navRef = useRef<HTMLElement>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!servicesOpen && !mobileOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("mousedown", closeOnOutsideClick);
    };
  }, [mobileOpen, servicesOpen]);

  const motionProps = reduceMotion
    ? { initial: false as const, animate: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
      };

  const renderServiceLinks = (mobile = false) => (
    <div className={mobile ? "mobile-service-list" : "service-menu-grid"}>
      {servicePages.slice(0, 4).map((service) => (
        <Link
          href={"/services/" + service.slug}
          className="service-menu-link"
          key={service.slug}
          onClick={() => {
            setServicesOpen(false);
            setMobileOpen(false);
          }}
        >
          <span className="service-menu-icon">
            <Icon name={service.icon} />
          </span>
          <span>
            <strong>{service.navLabel}</strong>
            <small>{service.eyebrow}</small>
          </span>
          <Icon name="arrow" className="service-menu-arrow" />
        </Link>
      ))}
    </div>
  );

  return (
    <header className="site-header">
      <div className="top-ribbon">
        <div className="site-container top-ribbon-inner">
          <p>
            <span className="ribbon-dot" />
            A little more care, whenever you need it
          </p>
          <a href={companyInfo.phoneHref}>
            <Icon name="phone" />
            <span>Care team: {companyInfo.phone}</span>
          </a>
        </div>
      </div>

      <nav className="site-container nav-shell" ref={navRef} aria-label="Main navigation">
        <BrandLogo priority />

        <div className="desktop-nav">
          <Link href="/" className={pathname === "/" ? "nav-link active" : "nav-link"}>
            Home
          </Link>

          <div className="services-nav">
            <button
              type="button"
              className={servicesOpen ? "nav-link services-trigger active" : "nav-link services-trigger"}
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen((open) => !open)}
            >
              Services
              <Icon name="chevron" className={servicesOpen ? "chevron is-open" : "chevron"} />
            </button>
            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  id="services-menu"
                  className="services-dropdown"
                  {...motionProps}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
                >
                  <div className="services-dropdown-heading">
                    <span className="eyebrow">CARE, CONNECTED</span>
                    <p>Find the support you need.</p>
                  </div>
                  {renderServiceLinks()}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {primaryLinks.map((link) => (
            <Link
              href={link.href}
              className={pathname === link.href ? "nav-link active" : "nav-link"}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/about" className={pathname === "/about" ? "nav-link active" : "nav-link"}>
            About
          </Link>
        </div>

        <div className="nav-actions">
          <a className="nav-login" href="https://restorehealthservices.in/auth/login">
            Member login
          </a>
          <Link href="/services/contact-us" className="button button-dark button-nav">
            Talk to us
            <Icon name="arrow" />
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => {
            setMobileOpen((open) => !open);
            setServicesOpen(false);
          }}
        >
          <Icon name={mobileOpen ? "close" : "menu"} />
        </button>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation"
              className="mobile-nav"
              {...motionProps}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
            >
              <Link href="/" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
                Home
              </Link>
              <button
                type="button"
                className="mobile-nav-link mobile-services-trigger"
                aria-expanded={servicesOpen}
                aria-controls="mobile-services-menu"
                onClick={() => setServicesOpen((open) => !open)}
              >
                Services
                <Icon name="chevron" className={servicesOpen ? "chevron is-open" : "chevron"} />
              </button>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    id="mobile-services-menu"
                    className="mobile-services-panel"
                    {...motionProps}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.16 }}
                  >
                    {renderServiceLinks(true)}
                  </motion.div>
                )}
              </AnimatePresence>
              {primaryLinks.map((link) => (
                <Link
                  href={link.href}
                  className="mobile-nav-link"
                  key={link.href}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/about" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
                About
              </Link>
              <Link
                href="/services/contact-us"
                className="button button-dark mobile-contact-button"
                onClick={() => setMobileOpen(false)}
              >
                Talk to us
                <Icon name="arrow" />
              </Link>
              <a className="mobile-login" href="https://restorehealthservices.in/auth/login">
                Member login
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
