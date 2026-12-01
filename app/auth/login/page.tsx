import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { companyInfo } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Member login",
  description: "Open the Restore Health Services member portal.",
};

export default function LoginPage() {
  return (
    <main id="main-content" className="login-page">
      <section className="login-card">
        <Image className="login-logo" src="/logo.png" alt="Restore Health Services" width={76} height={76} priority />
        <span className="eyebrow">RESTORE HEALTH SERVICES</span>
        <h1>Welcome back.</h1>
        <p>Continue to the Restore Health Services member portal to access your account.</p>
        <a className="button button-dark login-portal-button" href="https://restorehealthservices.in/auth/login">
          Open member portal <span aria-hidden="true">↗</span>
        </a>
        <p className="login-help">Need help accessing your account? <a href={companyInfo.emailHref}>Email our team</a>.</p>
        <Link href="/" className="login-home-link">Back to Restore Health Services</Link>
      </section>
    </main>
  );
}
