export type IconName =
  | "heart"
  | "flask"
  | "cash"
  | "medicine"
  | "doctor"
  | "shield"
  | "users"
  | "check"
  | "clock"
  | "hospital"
  | "certificate";

export type ServiceFeature = {
  title: string;
  body: string;
  icon: IconName;
  document?: string;
};

export type SitePhoto = {
  src: string;
  alt: string;
  photographer?: string;
  source?: string;
};

export const homeHeroPhoto: SitePhoto = {
  src: "https://images.unsplash.com/photo-1758691461957-474a7686e388?auto=format&fit=crop&crop=faces&w=1600&q=82",
  alt: "A doctor speaking with a patient in a modern office",
  photographer: "Vitaly Gariev",
  source: "https://unsplash.com/photos/doctor-consults-with-patient-in-modern-office-7-l5EL7YHI4",
};

export const aboutHeroPhoto: SitePhoto = {
  src: "https://images.unsplash.com/photo-1676313027775-a5a3dca6f98b?auto=format&fit=crop&crop=faces&w=1400&q=80",
  alt: "A doctor talking with a child during a clinic visit",
  photographer: "Bermix Studio",
  source: "https://unsplash.com/photos/a-woman-in-a-white-lab-coat-sitting-on-a-couch-with-a-little-girl-Kru-gp6dgS0",
};

export const contactHeroPhoto: SitePhoto = {
  src: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&crop=faces&w=1400&q=80",
  alt: "A doctor talking with a patient during a clinic consultation",
  photographer: "National Cancer Institute",
  source: "https://unsplash.com/photos/doctor-talking-to-patient-in-clinic-tl447mekwuQ",
};

export type ServiceContent = {
  slug: string;
  navLabel: string;
  title: string;
  eyebrow: string;
  summary: string;
  icon: IconName;
  facts: string[];
  photo?: SitePhoto;
  features: ServiceFeature[];
  guide?: {
    title: string;
    intro: string;
    steps: { title: string; body: string }[];
    notes: string[];
  };
  cta: string;
};

export const servicePages: ServiceContent[] = [
  {
    slug: "blood-test",
    navLabel: "Blood Test",
    title: "Clearer answers, from the comfort of home.",
    eyebrow: "NABL certified lab diagnostics",
    summary:
      "Get reliable health insights through carefully handled sample collection and clear digital reports, with support at each step.",
    icon: "flask",
    facts: ["Home sample collection", "Certified lab network", "Digital reports"],
    photo: {
      src: "https://images.unsplash.com/photo-1778864874378-c3aa56a744c5?auto=format&fit=crop&crop=faces&w=1400&q=80",
      alt: "A healthcare professional drawing a blood sample from a patient's arm",
      photographer: "Saad Ali",
      source: "https://unsplash.com/photos/medical-professional-drawing-blood-from-a-patients-arm-LWtwTHR33To",
    },
    features: [
      {
        title: "Home sample collection",
        body: "Arrange a hygienic sample draw at home with a trained phlebotomist.",
        icon: "heart",
      },
      {
        title: "Careful lab handling",
        body: "Samples are processed through certified laboratory partners.",
        icon: "check",
      },
      {
        title: "Easy to access reports",
        body: "Receive your results digitally and share them with your doctor.",
        icon: "clock",
      },
    ],
    guide: {
      title: "What to expect from a blood test",
      intro:
        "A little preparation can make it easier to arrange sample collection and understand your report. Collection options and timing depend on the requested test and your location.",
      steps: [
        {
          title: "Confirm the test",
          body: "Tell the care team which test you need or ask about the test your clinician recommended. Available tests and packages can vary.",
        },
        {
          title: "Arrange collection",
          body: "Check whether home collection is available in your area, along with the appointment time, charges and any instructions from the lab.",
        },
        {
          title: "Review your report",
          body: "Receive the report through the available channel and discuss what it means with a qualified healthcare professional.",
        },
      ],
      notes: [
        "Fasting and timing requirements vary by test. Follow the instructions given by your clinician or laboratory.",
        "Do not stop or change prescribed medicines for a test unless a qualified clinician tells you to.",
        "Collection availability, report timing and charges depend on the service and your location.",
      ],
    },
    cta: "Ask about blood tests",
  },
  {
    slug: "hospicase",
    navLabel: "Hospicash",
    title: "More support through a hospital stay.",
    eyebrow: "Financial protection",
    summary:
      "Hospicash can provide a fixed daily allowance during an eligible hospital stay, helping with incidental expenses while you focus on recovery.",
    icon: "cash",
    facts: ["Daily hospital cash allowance", "Enhanced ICU benefit", "Simple claim support"],
    photo: {
      src: "/hospicash-hospital-care.png",
      alt: "A patient receiving care during a hospital stay with a nurse and family member nearby",
    },
    features: [
      {
        title: "Daily cash allowance",
        body: "Receive a fixed daily amount for eligible hospitalisation, according to the selected plan.",
        icon: "cash",
      },
      {
        title: "Enhanced ICU benefit",
        body: "Some plans include an increased daily benefit for eligible ICU stays.",
        icon: "hospital",
      },
      {
        title: "Clear claim guidance",
        body: "Get help understanding the documents and steps needed for a claim.",
        icon: "check",
      },
    ],
    guide: {
      title: "Review the benefit before you rely on it",
      intro:
        "Hospicash is a fixed daily allowance for an eligible hospital stay. The amount and qualifying conditions are set by the applicable plan or policy schedule.",
      steps: [
        {
          title: "Read the schedule",
          body: "Confirm the daily benefit, any ICU benefit, eligible members, limits and exclusions for the option you are considering.",
        },
        {
          title: "Ask about claim documents",
          body: "Before an admission, ask the provider which hospital records and forms may be needed to support a claim.",
        },
        {
          title: "Follow the claim process",
          body: "Submit the requested information through the stated channel. Each claim is assessed against the applicable terms.",
        },
      ],
      notes: [
        "An admission does not automatically qualify; eligibility depends on the applicable terms.",
        "Daily amounts, limits and ICU benefits can differ between plans.",
        "Review all exclusions and claim conditions before choosing a plan.",
      ],
    },
    cta: "Ask about Hospicash",
  },
  {
    slug: "online-medicine",
    navLabel: "Medicine",
    title: "Everyday medicines, delivered with care.",
    eyebrow: "Doorstep pharmacy",
    summary:
      "Request prescription medicines and wellness essentials with pharmacist review, verified sourcing and convenient doorstep delivery.",
    icon: "medicine",
    facts: ["Pharmacist reviewed", "Genuine medicines", "Doorstep delivery"],
    photo: {
      src: "https://images.unsplash.com/photo-1580281657527-47f249e8f4df?auto=format&fit=crop&crop=faces&w=1400&q=80",
      alt: "A pharmacist selecting medication from a pharmacy shelf",
      photographer: "National Cancer Institute",
      source: "https://unsplash.com/photos/pharmacist-reaching-for-medication-on-shelf-byGTytEGjBo",
    },
    features: [
      {
        title: "Pharmacist review",
        body: "Prescription orders are reviewed by a qualified pharmacist before fulfilment.",
        icon: "check",
      },
      {
        title: "Careful sourcing",
        body: "Medicines are sourced through pharmacy partners and delivered in sealed packaging.",
        icon: "medicine",
      },
      {
        title: "Delivery updates",
        body: "Get support and updates while your order is being prepared and delivered.",
        icon: "clock",
      },
    ],
    guide: {
      title: "From prescription to delivery",
      intro:
        "Orders depend on product availability, pharmacy review and whether delivery is available in your area. Confirm the order details before it is processed.",
      steps: [
        {
          title: "Share prescription details",
          body: "Provide a valid prescription when one is required. A partner pharmacist may review the order before fulfilment.",
        },
        {
          title: "Confirm the order",
          body: "Check the medicine, strength, quantity, price and delivery details with the pharmacy team before the order is finalised.",
        },
        {
          title: "Use medicines as directed",
          body: "Follow the instructions from your prescribing clinician or pharmacist, and contact them if you have questions about use.",
        },
      ],
      notes: [
        "Do not start, stop or change a medicine without advice from a qualified clinician.",
        "Availability and delivery depend on local service coverage and pharmacy stock.",
        "For urgent symptoms, contact an appropriate local healthcare provider.",
      ],
    },
    cta: "Ask about medicine delivery",
  },
  {
    slug: "online-doctor-consultation",
    navLabel: "Doctor Consultation",
    title: "A doctor, a conversation, a clearer next step.",
    eyebrow: "Online doctor consultation",
    summary:
      "Connect with verified doctors from home, discuss your concerns and receive guidance for what to do next.",
    icon: "doctor",
    facts: ["Convenient video consults", "Multiple specialties", "Digital prescriptions"],
    photo: homeHeroPhoto,
    features: [
      {
        title: "Talk from home",
        body: "Meet your doctor online without adding a clinic visit to a busy day.",
        icon: "doctor",
      },
      {
        title: "Specialist guidance",
        body: "Find support across a range of medical specialties, based on availability.",
        icon: "heart",
      },
      {
        title: "A useful follow-up",
        body: "Receive a digital prescription or care guidance when clinically appropriate.",
        icon: "check",
      },
    ],
    guide: {
      title: "Get ready for an online consultation",
      intro:
        "A clear conversation can help you and the doctor focus on your concern. Doctor availability and specialties may vary by time and location.",
      steps: [
        {
          title: "Choose an available doctor",
          body: "Check the listed specialty and available appointment times, then confirm the consultation details before booking.",
        },
        {
          title: "Prepare your questions",
          body: "Note your main symptoms, when they began, current medicines and any questions you want to discuss. Use the provider's secure process for health records.",
        },
        {
          title: "Discuss next steps",
          body: "The doctor will advise based on the consultation. Follow-up, tests or a prescription may be recommended when clinically appropriate.",
        },
      ],
      notes: [
        "Online consultation may not be suitable when a physical examination or urgent in-person care is needed.",
        "A prescription or particular treatment is not guaranteed; clinical decisions are made by the doctor.",
        "For a medical emergency, seek immediate help from an appropriate emergency healthcare provider.",
      ],
    },
    cta: "Book a consultation",
  },
  {
    slug: "personal-accident-covered",
    navLabel: "Accident cover",
    title: "Practical support when life takes an unexpected turn.",
    eyebrow: "Personal accident protection",
    summary:
      "Explore personal accident cover options and understand the benefits, eligibility and terms before choosing a plan.",
    icon: "shield",
    facts: ["Eligible members", "Benefit limits", "Claim steps"],
    photo: {
      src: "/accident-hospital-care.png",
      alt: "An accident patient recovering in a hospital bed with a bandaged arm and a supportive doctor and family",
    },
    features: [
      {
        title: "Confirm who is covered",
        body: "Check the covered members and eligibility rules listed in the policy schedule.",
        icon: "check",
      },
      {
        title: "Understand the benefits",
        body: "Review benefit amounts alongside limits, exclusions and plan conditions before choosing.",
        icon: "heart",
      },
      {
        title: "Know the claim steps",
        body: "Ask which documents and steps apply so you know how to contact support if an accident occurs.",
        icon: "clock",
      },
    ],
    guide: {
      title: "Before choosing accident cover",
      intro:
        "Accident cover options can differ in the people and events they include, the benefits offered and the conditions for a claim. Review the written terms before deciding.",
      steps: [
        {
          title: "Check who is covered",
          body: "Confirm the covered members and any eligibility requirements for the specific option you are considering.",
        },
        {
          title: "Compare the benefits",
          body: "Review benefit amounts, limits, exclusions and other conditions in the plan or policy schedule.",
        },
        {
          title: "Understand the claim steps",
          body: "Ask which documents and submission steps apply, and keep the relevant policy details available if you need support.",
        },
      ],
      notes: [
        "An accident or injury is not automatically covered; eligibility is determined by the applicable terms.",
        "Benefits and exclusions vary by plan, so use the written schedule as the source of truth.",
        "Contact the team with questions before purchase or policy issuance.",
      ],
    },
    cta: "Ask about accident cover",
  },
  {
    slug: "certificate",
    navLabel: "Certification",
    title: "Our credentials, available to review.",
    eyebrow: "Trust & transparency",
    summary:
      "Learn about Restore Health Services’ company registrations and certifications. Contact our team to request the current documents.",
    icon: "certificate",
    facts: ["MSME registration", "ISO 9001:2015", "Startup India recognition"],
    features: [
      {
        title: "MSME registration",
        body: "Government of India Udyam registration for Restore Health Services.",
        icon: "certificate",
        document: "/RSH%20MSME%20CERTIFICATE%20.pdf",
      },
      {
        title: "ISO 9001:2015",
        body: "Quality management certification listed in the supplied company materials.",
        icon: "check",
        document: "/ISO%20certificate.pdf",
      },
      {
        title: "Startup India recognition",
        body: "Company recognition listed in the supplied company materials.",
        icon: "certificate",
        document: "/RHS%20startup%20india%20certificate.pdf",
      },
    ],
    guide: {
      title: "A quick guide to the documents",
      intro:
        "The supplied company documents are available to preview below. Choose the item that matches the information you need, then open the original file for its details.",
      steps: [
        {
          title: "MSME registration",
          body: "Open the Udyam registration document for the company registration information shown there.",
        },
        {
          title: "ISO 9001:2015",
          body: "Preview the supplied quality management certificate and refer to the document for its stated scope and dates.",
        },
        {
          title: "Startup India recognition",
          body: "Open the DPIIT certificate of recognition to review its identifying details and validity dates.",
        },
      ],
      notes: [
        "Use the preview links on this page to open each supplied certificate.",
        "For a current copy or questions about a document, contact the team before using it for official purposes.",
        "The details and dates printed on each document apply to that document; review them directly.",
      ],
    },
    cta: "Request credentials",
  },
];

export const faqItems = [
  {
    question: "Who is Restore Health Services?",
    answer:
      "Restore Health Services brings healthcare support, consultations, diagnostics and related services together in one place, working with doctors and service partners.",
  },
  {
    question: "Can my family use the services?",
    answer:
      "Family options are available on selected plans. The people covered and benefits depend on the plan, so please review its details with our team before purchase.",
  },
  {
    question: "How do I know which service is right for me?",
    answer:
      "You can contact our support team for help understanding available services. For medical advice, speak with a qualified healthcare professional.",
  },
  {
    question: "Can I cancel a policy after it is issued?",
    answer:
      "The supplied Cancellation and Refund Policy says a policy cannot be cancelled and its premium cannot be refunded after issuance. Please read the full policy and contact support before purchase.",
  },
  {
    question: "How do I reach the care team?",
    answer:
      "Call +91 92054 56671 or write to helpline@restorehealthservices.in. WhatsApp support is also available from the contact page.",
  },
];

export type MembershipPlan = {
  slug: string;
  name: string;
  coverage: string;
  price: string;
  amount: number | null;
  tone: "mint" | "white" | "dark" | "gold";
  summary: string;
  benefits: string[];
};

export const plans: MembershipPlan[] = [
  {
    slug: "membership-30000",
    name: "Floater Membership",
    coverage: "2 adults",
    price: "₹30,000",
    amount: 30000,
    tone: "mint",
    summary: "Annual care membership for two adults, with access defined by your issued plan schedule.",
    benefits: [
      "Doctor consultation access, subject to plan limits and availability",
      "Blood tests and diagnostics, subject to the selected schedule",
      "Medicine services through participating pharmacy partners",
      "Hospicash or accident benefits only where listed in your schedule",
    ],
  },
  {
    slug: "membership-50000",
    name: "Family Floater",
    coverage: "2 adults + 2 children",
    price: "₹50,000",
    amount: 50000,
    tone: "white",
    summary: "Annual family membership for two adults and two children, with plan-specific service limits.",
    benefits: [
      "Doctor consultation access, subject to plan limits and availability",
      "Blood tests and diagnostics, subject to the selected schedule",
      "Medicine services through participating pharmacy partners",
      "Hospicash or accident benefits only where listed in your schedule",
    ],
  },
  {
    slug: "membership-75000",
    name: "Enhanced Membership",
    coverage: "As confirmed in your membership schedule",
    price: "₹75,000",
    amount: 75000,
    tone: "dark",
    summary: "A higher-value annual membership. Covered members, benefits and limits are confirmed in its schedule.",
    benefits: [
      "Doctor consultation access, subject to plan limits and availability",
      "Blood tests and diagnostics, subject to the selected schedule",
      "Medicine services through participating pharmacy partners",
      "Hospicash or accident benefits only where listed in your schedule",
    ],
  },
  {
    slug: "membership-100000",
    name: "Executive Floater",
    coverage: "2 adults + 2 children",
    price: "₹1,00,000",
    amount: 100000,
    tone: "gold",
    summary: "Executive annual family membership with covered members and benefits shown in the issued schedule.",
    benefits: [
      "Doctor consultation access, subject to plan limits and availability",
      "Blood tests and diagnostics, subject to the selected schedule",
      "Medicine services through participating pharmacy partners",
      "Hospicash or accident benefits only where listed in your schedule",
    ],
  },
  {
    slug: "custom-membership",
    name: "Custom Membership",
    coverage: "Tailored to your needs",
    price: "Custom",
    amount: null,
    tone: "white",
    summary: "Work with our team to shape a membership around your family and service needs.",
    benefits: [
      "Discuss the covered members and service requirements with an advisor",
      "Review the proposed benefits and limits before accepting a quote",
      "Receive a written membership schedule and confirmed price",
      "Payment becomes available after you approve the custom quote",
    ],
  },
];

export const companyInfo = {
  name: "Restore Health Services (OPC) Private Limited",
  address:
    "Office No. S-204, Second Floor, A-1, Sector 59, Noida, Gautam Buddha Nagar, Uttar Pradesh 201301",
  gstin: "09AAQCR1885F1ZU",
  cin: "U86909UW2026OPC257013",
  phone: "+91 92054 56671",
  phoneHref: "tel:+919205456671",
  secondaryPhone: "+91 84485 07406",
  secondaryPhoneHref: "tel:+918448507406",
  email: "helpline@restorehealthservices.in",
  emailHref: "mailto:helpline@restorehealthservices.in",
  issuanceEmail: "issuance@restorehealthservices.in",
  whatsapp:
    "https://wa.me/919205456671?text=Hello%20Restore%20Health%2C%20I%20would%20like%20help%20with%20a%20health%20service.",
};

export const policyPages = [
  {
    slug: "cancellation-and-refund-policy",
    title: "Cancellation and refund policy",
    eyebrow: "Clear terms, before you choose",
    updated: "19 August 2026",
    intro:
      "Please read these terms carefully before purchasing or activating any policy or healthcare-related service.",
    sections: [
      {
        title: "No refund after policy issuance",
        body: "After the policy has been issued, the premium amount will not be refunded.",
      },
      {
        title: "No cancellation after policy issuance",
        body: "Once the policy has been successfully issued, the policy cannot be cancelled.",
      },
      {
        title: "Why the policy cannot be cancelled",
        body: "The applicable amount is transferred to the respective service partner after the policy is issued, so cancellation and refund cannot be processed after issuance.",
      },
      {
        title: "Questions about this policy",
        body: "Please contact our support team before purchasing or activating a policy. By purchasing or activating a policy, the customer acknowledges and agrees to these terms.",
      },
    ],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms and conditions",
    eyebrow: "Using Restore Health Services",
    updated: "19 August 2026",
    intro:
      "These terms govern your access to the Restore Health Services website and the healthcare-related services made available through our platform.",
    sections: [
      {
        title: "Acceptance of terms",
        body: "By accessing or using the website, healthcare services, memberships, plans or other services offered through Restore Health Services, you acknowledge that you have read, understood and agreed to these Terms and Conditions.",
      },
      {
        title: "About our services",
        body: "Restore Health Services provides access to healthcare-related services, wellness benefits, consultations, diagnostics, medicines, healthcare memberships and other related services. Certain services may be provided directly by Restore Health Services while others may be fulfilled through authorised doctors, hospitals, laboratories, pharmacies, insurers or other service partners.",
      },
      {
        title: "Eligibility and accurate information",
        body: "You are responsible for providing accurate, complete and current information when using our website or requesting any service. This may include your name, contact details, age, healthcare information, prescription details, service requirements and other information necessary to process your request. Providing incorrect, incomplete or misleading information may affect the availability, processing or delivery of a requested service.",
      },
      {
        title: "Healthcare information",
        body: "Information available on this website is intended to provide general information regarding our healthcare services and should not be treated as a substitute for professional medical advice, diagnosis or treatment. Medical decisions should be made in consultation with an appropriately qualified healthcare professional. In case of a medical emergency, please seek immediate assistance from an appropriate emergency healthcare provider.",
      },
      {
        title: "Service availability",
        body: "The availability of services may depend on your location, service provider availability, eligibility requirements, operating hours, network availability and other service-specific conditions. We may update, replace, modify, suspend or discontinue a service where reasonably necessary.",
      },
      {
        title: "Plans, memberships and benefits",
        body: "Healthcare plans, memberships and benefit packages may contain different eligibility requirements, usage limits, credits, validity periods, coverage amounts, exclusions and service conditions. Customers should carefully review the applicable plan details and benefit information before making a purchase. Benefits associated with a specific plan are subject to the terms applicable to that plan and the relevant service partner.",
      },
      {
        title: "Pricing and payments",
        body: "Prices displayed on the website may be subject to applicable taxes, charges or fees as communicated at the time of purchase. Payments may be processed through authorised payment service providers. A transaction will be considered successful only after the relevant payment confirmation is received. Any payment failure, delay or technical issue caused by a bank, payment gateway or external payment provider may be subject to that provider's processing procedures.",
      },
      {
        title: "Cancellation and refunds",
        body: "Cancellation and refund eligibility is governed by our separate Cancellation and Refund Policy.",
      },
      {
        title: "Third-party service partners",
        body: "Some healthcare services may be delivered through third-party service partners such as hospitals, laboratories, pharmacies, doctors, healthcare professionals, insurers, payment processors or technology providers. Where a third-party provider is involved, additional terms, eligibility requirements or operational conditions of that provider may apply.",
      },
      {
        title: "User responsibilities",
        body: "When using our website and services, you agree not to provide false, misleading or fraudulent information; use another person's identity or personal information without appropriate authorisation; attempt to interfere with the security or functionality of the website; use our services for unlawful, fraudulent or abusive purposes; or copy, reproduce or misuse website content in violation of applicable rights.",
      },
      {
        title: "Account and access security",
        body: "If account-based services are made available, you are responsible for maintaining the confidentiality of your login information and for activities performed through your account. Please notify our support team if you become aware of unauthorised access or suspicious activity.",
      },
      {
        title: "Intellectual property",
        body: "Unless otherwise stated, the website's branding, text, graphics, design, logos and other proprietary content belonging to Restore Health Services may not be copied, reproduced, distributed or commercially used without appropriate permission.",
      },
      {
        title: "Privacy and personal information",
        body: "Personal information submitted through this website is handled in accordance with our Privacy Policy and applicable requirements.",
      },
      {
        title: "Website availability",
        body: "We aim to keep our website and digital services available and functional. However, temporary interruptions may occur due to maintenance, updates, network problems, technical failures or other circumstances. We may perform maintenance or updates where required to maintain or improve the website and its services.",
      },
      {
        title: "Limitation of responsibility",
        body: "To the extent permitted by applicable law, Restore Health Services will not be responsible for losses resulting solely from circumstances beyond its reasonable control, including failures of independent third-party systems, networks or service providers. Nothing in these Terms is intended to exclude rights or remedies that cannot lawfully be excluded.",
      },
      {
        title: "Suspension or termination",
        body: "We may restrict or suspend access to website features or services where reasonably necessary to address misuse, suspected fraud, security risks, unlawful activity or violations of these Terms.",
      },
      {
        title: "Changes to these terms",
        body: "These Terms and Conditions may be updated from time to time to reflect changes in our services, operational practices or applicable requirements. The updated version will be published on this page.",
      },
      {
        title: "Governing law",
        body: "These Terms and Conditions are governed by the laws applicable in India. Any dispute or proceeding will be handled in accordance with applicable law and the jurisdiction permitted under such law.",
      },
      {
        title: "Contact us",
        body: "If you have questions about these Terms and Conditions or require assistance regarding our services, please contact Restore Health Services through our official Contact Us page. By continuing to access or use our website or services, you acknowledge that you have read and understood these Terms and Conditions.",
      },
    ],
  },
  {
    slug: "privacy-policy",
    title: "Privacy information",
    eyebrow: "Your information matters",
    updated: null,
    intro:
      "Please contact our team before sharing personal or medical information if you have questions about how it will be handled.",
    sections: [
      {
        title: "Information you share",
        body: "When you contact Restore Health Services, share only the details needed for the team to respond to your request. A service request may require additional information to coordinate with the relevant healthcare or service partner.",
      },
      {
        title: "How to ask a privacy question",
        body: "For questions about access, correction, deletion or handling of personal information, contact helpline@restorehealthservices.in. The healthcare provider or service partner involved in a service may also have terms that apply to the information they handle.",
      },
      {
        title: "Protecting sensitive information",
        body: "Avoid sending medical records, identity documents or other sensitive information through a general enquiry unless the care team has told you how to share them securely.",
      },
    ],
  },
];

export const aboutSections = [
  {
    title: "A more connected healthcare journey",
    body: "Healthcare can feel fragmented. Finding the right doctor, arranging diagnostics and keeping track of next steps can become overwhelming. Restore Health Services brings these experiences closer together so people can find support with greater confidence and convenience.",
  },
  {
    title: "Our mission",
    body: "To simplify healthcare access by connecting people with the services, professionals and information they need through a technology-first experience designed around real human needs.",
  },
  {
    title: "Our vision",
    body: "We believe technology should bring people closer to care. We are building a connected ecosystem that makes healthcare more understandable, accessible and convenient for individuals and families.",
  },
  {
    title: "What guides us",
    body: "Patient first. Trust and security. Connected care. A better, clearer experience for the people who use our services.",
  },
];
