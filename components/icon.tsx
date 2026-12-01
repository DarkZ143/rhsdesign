import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBars,
  faCapsules,
  faCertificate,
  faCheck,
  faChevronDown,
  faClock,
  faCommentDots,
  faCoins,
  faEnvelope,
  faFlask,
  faHeartPulse,
  faHospital,
  faLocationDot,
  faPhone,
  faShieldHeart,
  faUserDoctor,
  faUsers,
  faXmark,
  type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import type { IconName } from "@/lib/site-content";

const icons: Record<IconName | "arrow" | "chevron" | "menu" | "close" | "phone" | "email" | "location" | "chat", IconDefinition> = {
  heart: faHeartPulse,
  flask: faFlask,
  cash: faCoins,
  medicine: faCapsules,
  doctor: faUserDoctor,
  shield: faShieldHeart,
  users: faUsers,
  check: faCheck,
  clock: faClock,
  hospital: faHospital,
  certificate: faCertificate,
  arrow: faArrowRight,
  chevron: faChevronDown,
  menu: faBars,
  close: faXmark,
  phone: faPhone,
  email: faEnvelope,
  location: faLocationDot,
  chat: faCommentDots,
};

export function Icon({
  name,
  className,
}: {
  name: keyof typeof icons;
  className?: string;
}) {
  return (
    <FontAwesomeIcon
      icon={icons[name]}
      className={className}
      aria-hidden="true"
      focusable="false"
    />
  );
}

export function CareIcon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  return <Icon name={name} className={className} />;
}
