import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteLoader } from "@/components/site-loader";
import { FloatingSupport } from "@/components/floating-support";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://restorehealthservices.in"),
  title: {
    default: "Restore Health Services | Connected care, made simple",
    template: "%s | Restore Health Services",
  },
  description:
    "Find connected healthcare support for your family, from doctor consultations and diagnostics to medicines and health plans.",
  applicationName: "Restore Health Services",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Restore Health Services",
    title: "Restore Health Services | Connected care, made simple",
    description:
      "Expert care, helpful technology and personal support, connected around you and your family.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Restore Health Services",
    description:
      "Expert care, helpful technology and personal support, connected around you and your family.",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4faf6",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteLoader />
        <SiteHeader />
        {children}
        <SiteFooter />
        <FloatingSupport />
      </body>
    </html>
  );
}
