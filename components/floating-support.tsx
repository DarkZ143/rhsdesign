import { Icon } from "@/components/icon";
import { companyInfo } from "@/lib/site-content";

export function FloatingSupport() {
  return (
    <a
      className="floating-support"
      href={companyInfo.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with the Restore Health Services care team on WhatsApp"
    >
      <span className="floating-support-icon"><Icon name="chat" /></span>
      <span className="floating-support-copy">
        <small>CARE TEAM</small>
        <strong>Chat with us</strong>
      </span>
      <Icon name="arrow" className="floating-support-arrow" />
    </a>
  );
}
