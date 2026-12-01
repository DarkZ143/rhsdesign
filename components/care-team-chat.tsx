"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/icon";
import { MEMBERSHIP_TERMS_VERSION, membershipTerms } from "@/lib/membership-terms";
import { RHS_LANGUAGES } from "@/lib/localization/app_language";
import { localizeLuckyAiCoverage, translateLuckyAi } from "@/lib/localization/lucky_ai";
import { useRhsLanguage } from "@/lib/localization/app_language_provider";
import type { LanguageCode } from "@/lib/localization/app_language";
import type { MembershipPlan } from "@/lib/site-content";

type ChatStep = "name" | "plan" | "terms" | "billing" | "custom" | "complete";
type PaymentMethod = "debit-card" | "credit-card" | "upi";
type CheckoutResult = {
  orderId: string;
  membershipId: string;
  emailStatus: "sent" | "not_configured" | "failed" | "partial";
  issuanceEmailStatus: "sent" | "not_configured" | "failed";
  email: string;
  total: number;
};

const paymentMethods: { id: PaymentMethod; mark: string }[] = [
  { id: "upi", mark: "UPI" },
  { id: "debit-card", mark: "DC" },
  { id: "credit-card", mark: "CC" },
];

const playStoreUrl = "https://play.google.com/store";

function formatRupees(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function CareTeamChat({
  plans,
  whatsapp,
}: {
  plans: MembershipPlan[];
  whatsapp: string;
}) {
  const { language, setLanguage } = useRhsLanguage();
  const chatLanguage = language.code;
  const isHindi = chatLanguage === "hi";
  const t = (key: string, params?: Readonly<Record<string, string | number>>) =>
    translateLuckyAi(language.code, key, params);
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<ChatStep>("name");
  const [fullName, setFullName] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null);
  const [termsModalOpen, setTermsModalOpen] = useState(false);
  const [termsReadToEnd, setTermsReadToEnd] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | "">("");
  const [submitting, setSubmitting] = useState(false);
  const [hasCheckoutError, setHasCheckoutError] = useState(false);
  const [checkoutErrorKey, setCheckoutErrorKey] = useState("care_chat_checkout_error");
  const [result, setResult] = useState<CheckoutResult | null>(null);
  const [languageSaveFailed, setLanguageSaveFailed] = useState(false);
  const termsScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen && !termsModalOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (termsModalOpen) setTermsModalOpen(false);
        else setIsOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen, termsModalOpen]);

  useEffect(() => {
    if (!termsModalOpen) return;
    const content = termsScrollRef.current;
    if (content && content.scrollHeight <= content.clientHeight + 4) {
      setTermsReadToEnd(true);
    }
  }, [termsModalOpen]);

  function resetChat() {
    setStep("name");
    setFullName("");
    setSelectedPlan(null);
    setTermsModalOpen(false);
    setTermsReadToEnd(false);
    setTermsAccepted(false);
    setPaymentMethod("");
    setSubmitting(false);
    setHasCheckoutError(false);
    setCheckoutErrorKey("care_chat_checkout_error");
    setResult(null);
  }

  function handleNameSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("fullName") || "").trim();
    if (name.length < 2) return;
    setFullName(name);
    setStep("plan");
  }

  function selectPlan(plan: MembershipPlan) {
    setSelectedPlan(plan);
    setHasCheckoutError(false);
    setTermsAccepted(false);
    setTermsReadToEnd(false);
    setStep(plan.amount === null ? "custom" : "terms");
  }

  async function handlePayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedPlan || selectedPlan.amount === null) return;
    setHasCheckoutError(false);
    setCheckoutErrorKey("care_chat_checkout_error");
    setSubmitting(true);
    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/membership/mock-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planSlug: selectedPlan.slug,
          fullName,
          email: String(formData.get("email") || ""),
          phone: String(formData.get("phone") || ""),
          paymentMethod,
          termsAccepted,
          termsVersion: MEMBERSHIP_TERMS_VERSION,
        }),
      });
      const payload = await response.json();

      if (!response.ok) {
        if (response.status === 503 || response.status === 502) {
          setCheckoutErrorKey("care_chat_email_failed");
        }
        throw new Error(t("care_chat_checkout_error"));
      }

      setResult(payload as CheckoutResult);
      setStep("complete");
    } catch {
      setHasCheckoutError(true);
    } finally {
      setSubmitting(false);
    }
  }

  const activeStep = step === "name" ? 1 : step === "plan" || step === "custom" ? 2 : step === "terms" ? 3 : step === "billing" ? 4 : 5;

  return (
    <>
      <button
        className="floating-support"
        type="button"
        aria-label={isOpen ? t("care_chat_close") : t("care_chat_open")}
        aria-expanded={isOpen}
        aria-controls="care-team-chat-panel"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="floating-support-icon"><Icon name="chat" /></span>
        <span className="floating-support-copy">
          <small>{t("care_chat_launcher_label")}</small>
          <strong>{t("care_chat_launcher_title")}</strong>
        </span>
        <Icon name={isOpen ? "close" : "arrow"} className="floating-support-arrow" />
      </button>

      {isOpen && (
        <section className="care-chat-panel" id="care-team-chat-panel" role="dialog" aria-label={t("care_chat_title")} lang={chatLanguage} dir={language.dir}>
          <header className="care-chat-header">
            <div className="care-chat-brand-mark"><Icon name="heart" /></div>
            <div className="care-chat-header-copy">
              <span>RESTORE HEALTH SERVICES</span>
              <strong>{t("care_chat_title")}</strong>
              <small><i /> {t("care_chat_status")}</small>
              {languageSaveFailed && <small className="care-chat-language-error" role="status">{t("care_chat_language_save_error")}</small>}
            </div>
            <div className="care-chat-header-actions">
              {step !== "name" && step !== "complete" && (
                <button type="button" className="care-chat-reset" onClick={resetChat}>{t("care_chat_start_over")}</button>
              )}
              <label className="care-chat-language-label">
                <span className="sr-only">{t("language")}</span>
                <select
                  className="care-chat-language-select"
                  value={chatLanguage}
                  aria-label={t("language")}
                  onChange={(event) => {
                    setLanguageSaveFailed(!setLanguage(event.currentTarget.value as LanguageCode));
                  }}
                >
                  {RHS_LANGUAGES.map((option) => (
                    <option key={option.code} value={option.code}>{option.nativeName}</option>
                  ))}
                </select>
              </label>
              <button type="button" className="care-chat-close" aria-label={t("care_chat_close")} onClick={() => setIsOpen(false)}><Icon name="close" /></button>
            </div>
          </header>

          <div className="care-chat-progress" aria-label={t("care_chat_step_count", { step: Math.min(activeStep, 4) })}>
            {[t("care_chat_step_name"), t("care_chat_step_plan"), t("care_chat_step_terms"), t("care_chat_step_payment")].map((label, index) => {
              const number = index + 1;
              const isCurrent = activeStep === number || (step === "complete" && number === 4);
              const isDone = activeStep > number || step === "complete";
              return (
                <div className={isCurrent ? "care-chat-progress-step is-current" : isDone ? "care-chat-progress-step is-done" : "care-chat-progress-step"} key={label}>
                  <span>{isDone ? <Icon name="check" /> : number}</span>{label}
                </div>
              );
            })}
          </div>

          <div className="care-chat-body">
            <div className="care-chat-message care-chat-message-team">
              <span className="care-chat-avatar"><Icon name="heart" /></span>
              <p>{t("care_chat_greeting", { name: fullName ? `, ${fullName}` : "" })}</p>
            </div>

            {step === "name" && (
              <div className="care-chat-step-content">
                <h2>{t("care_chat_name_question")}</h2>
                <p>{t("care_chat_name_help")}</p>
                <form className="care-chat-form" onSubmit={handleNameSubmit}>
                  <label className="care-chat-label" htmlFor="care-chat-name">{t("care_chat_full_name")}</label>
                  <input id="care-chat-name" name="fullName" autoComplete="name" maxLength={100} minLength={2} required placeholder={t("care_chat_name_placeholder")} />
                  <button className="care-chat-primary" type="submit">{t("care_chat_continue")} <Icon name="arrow" /></button>
                </form>
              </div>
            )}

            {step === "plan" && (
              <div className="care-chat-step-content">
                <h2>{t("care_chat_plan_question")}</h2>
                <p>{t("care_chat_plan_help")}</p>
                <div className="care-chat-plan-list">
                  {plans.map((plan, index) => (
                    <button className="care-chat-plan" type="button" key={plan.slug} onClick={() => selectPlan(plan)}>
                      <span className="care-chat-plan-index">0{index + 1}</span>
                      <span className="care-chat-plan-copy"><strong>{plan.name}</strong><small>{localizeLuckyAiCoverage(chatLanguage, plan.coverage)}</small></span>
                      <span className="care-chat-plan-price">{plan.amount === null ? t("care_chat_get_quote") : formatRupees(plan.amount)}<Icon name="arrow" /></span>
                    </button>
                  ))}
                </div>
                <button className="care-chat-back" type="button" onClick={() => setStep("name")}>{t("care_chat_back_name")}</button>
              </div>
            )}

            {step === "custom" && selectedPlan && (
              <div className="care-chat-step-content care-chat-custom">
                <span className="care-chat-step-kicker">{t("care_chat_custom_label")}</span>
                <h2>{selectedPlan.name}</h2>
                <p>{t("care_chat_custom_help")}</p>
                <Link className="care-chat-primary care-chat-link-button" href="/services/contact-us">{t("care_chat_request_quote")} <Icon name="arrow" /></Link>
                <button className="care-chat-back" type="button" onClick={() => setStep("plan")}>{t("care_chat_choose_another")}</button>
              </div>
            )}

            {step === "terms" && selectedPlan && (
              <div className="care-chat-step-content">
                <span className="care-chat-step-kicker">{t("care_chat_selected_plan")}</span>
                <h2>{selectedPlan.name}</h2>
                <div className="care-chat-selected-summary">
                  <span>{localizeLuckyAiCoverage(chatLanguage, selectedPlan.coverage)}</span>
                  <strong>{formatRupees(selectedPlan.amount ?? 0)} <small>{t("care_chat_gst")}</small></strong>
                </div>
                <p>{t("care_chat_terms_intro")}</p>
                <button className="care-chat-terms-open" type="button" onClick={() => { setTermsReadToEnd(false); setTermsModalOpen(true); }}>
                  <span className="care-chat-terms-icon"><Icon name="shield" /></span>
                  <span><strong>{t("care_chat_terms_button")}</strong><small>{t("care_chat_terms_summary")}</small></span>
                  <Icon name="arrow" />
                </button>
                {termsReadToEnd && (
                  <label className="care-chat-consent">
                    <input type="checkbox" checked={termsAccepted} onChange={(event) => setTermsAccepted(event.currentTarget.checked)} />
                    <span>{t("care_chat_terms_consent")}</span>
                  </label>
                )}
                <button className="care-chat-primary" type="button" disabled={!termsAccepted} onClick={() => setStep("billing")}>
                  {t("care_chat_continue_billing")} <Icon name="arrow" />
                </button>
                <button className="care-chat-back" type="button" onClick={() => setStep("plan")}>{t("care_chat_change_plan")}</button>
              </div>
            )}

            {step === "billing" && selectedPlan && selectedPlan.amount !== null && (
              <div className="care-chat-step-content">
                <span className="care-chat-step-kicker">{t("care_chat_checkout_label", { plan: selectedPlan.name })}</span>
                <h2>{t("care_chat_billing_title")}</h2>
                <p>{t("care_chat_billing_help")}</p>
                <form className="care-chat-form" onSubmit={handlePayment}>
                  <label className="care-chat-label" htmlFor="care-chat-email">{t("care_chat_email")}</label>
                  <input id="care-chat-email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@example.com" />
                  <label className="care-chat-label" htmlFor="care-chat-phone">{t("care_chat_phone")}</label>
                  <input id="care-chat-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" minLength={10} maxLength={16} required placeholder="+91 98765 43210" />
                  <fieldset className="care-chat-payment-methods">
                    <legend>{t("care_chat_payment_method")}</legend>
                    {paymentMethods.map((method) => (
                      <label className={paymentMethod === method.id ? "care-chat-payment-option is-selected" : "care-chat-payment-option"} key={method.id}>
                        <input type="radio" name="carePaymentMethod" value={method.id} checked={paymentMethod === method.id} onChange={() => setPaymentMethod(method.id)} />
                        <span>{method.mark}</span>{t(method.id === "upi" ? "care_chat_upi" : method.id === "debit-card" ? "care_chat_debit_card" : "care_chat_credit_card")}
                      </label>
                    ))}
                  </fieldset>
                  <p className="care-chat-demo-note"><Icon name="shield" /> {t("care_chat_demo_only")}</p>
                  <button className="care-chat-primary" type="submit" disabled={!termsAccepted || !paymentMethod || submitting}>
                    {submitting ? t("care_chat_processing") : t("care_chat_payment_cta", { total: formatRupees(selectedPlan.amount + Math.round(selectedPlan.amount * 0.05)) })}
                    {!submitting && <Icon name="arrow" />}
                  </button>
                  {hasCheckoutError && <p className="care-chat-error" role="alert">{t(checkoutErrorKey)}</p>}
                </form>
                <button className="care-chat-back" type="button" onClick={() => setStep("terms")}>{t("care_chat_step_terms")}</button>
              </div>
            )}

            {step === "complete" && result && (
              <div className="care-chat-step-content care-chat-complete" role="status" aria-live="polite">
                <span className="care-chat-success-icon"><Icon name="check" /></span>
                <span className="care-chat-step-kicker">{t("care_chat_complete_label")}</span>
                <h2>{t("care_chat_thanks", { name: fullName.split(" ")[0] })}</h2>
                <p>{t("care_chat_confirmation_email", { email: result.email })}</p>
                <div className="care-chat-membership-id"><small>{t("care_chat_membership_number")}</small><strong>{result.membershipId}</strong></div>
                <p className="care-chat-invoice-note">{t("care_chat_invoice_note")}</p>
                <div className={result.emailStatus === "sent" ? "care-chat-email-status is-sent" : "care-chat-email-status"}>
                  {result.emailStatus === "sent" ? t("care_chat_email_sent") : result.emailStatus === "not_configured" ? t("care_chat_email_pending") : t("care_chat_email_failed")}
                </div>
                <a className="care-chat-app-link" href={playStoreUrl} target="_blank" rel="noreferrer">
                  <span className="care-chat-app-mark">▶</span>
                  <span><small>{t("care_chat_app_kicker")}</small><strong>{t("care_chat_download_app")}</strong></span>
                  <Icon name="arrow" />
                </a>
                <button className="care-chat-back" type="button" onClick={resetChat}>{t("care_chat_restart")}</button>
              </div>
            )}
          </div>

          <footer className="care-chat-footer">
            <span>{t("care_chat_human_help")}</span>
            <a href={whatsapp} target="_blank" rel="noreferrer">{t("care_chat_whatsapp")} <Icon name="arrow" /></a>
          </footer>
        </section>
      )}

      {termsModalOpen && selectedPlan && (
        <div className="care-chat-terms-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setTermsModalOpen(false); }}>
          <section className="care-chat-terms-dialog" role="dialog" aria-modal="true" aria-labelledby="care-chat-terms-title" aria-describedby="care-chat-terms-intro" lang={chatLanguage} dir={language.dir}>
            <header className="care-chat-terms-header">
              <div><span>{t("care_chat_terms_read_kicker")}</span><h2 id="care-chat-terms-title">{t("care_chat_terms_title")}</h2></div>
              <button type="button" aria-label={t("care_chat_close")} onClick={() => setTermsModalOpen(false)}><Icon name="close" /></button>
            </header>
            <div className="care-chat-terms-scroll" ref={termsScrollRef} onScroll={(event) => {
              const element = event.currentTarget;
              if (element.scrollTop + element.clientHeight >= element.scrollHeight - 16) setTermsReadToEnd(true);
            }}>
              <p className="care-chat-terms-intro" id="care-chat-terms-intro">{t("care_chat_terms_plan_intro", { plan: selectedPlan.name })}</p>
              {membershipTerms.map((section) => (
                <article className="care-chat-terms-section" key={section.title}>
                  <h3>{isHindi ? section.hindiTitle : section.title}</h3>
                  <p>{isHindi ? section.hindiBody : section.body}</p>
                </article>
              ))}
              <div className="care-chat-terms-links">
                <Link href="/terms-and-conditions" target="_blank">{t("care_chat_website_terms")} <Icon name="arrow" /></Link>
                <Link href="/cancellation-and-refund-policy" target="_blank">{t("care_chat_refund_policy")} <Icon name="arrow" /></Link>
              </div>
            </div>
            <footer className="care-chat-terms-footer">
              <span>{termsReadToEnd ? t("care_chat_terms_scroll_done") : t("care_chat_terms_scroll_hint")}</span>
              <button type="button" disabled={!termsReadToEnd} onClick={() => setTermsModalOpen(false)}>
                {termsReadToEnd ? t("care_chat_terms_done_button") : t("care_chat_terms_read_button")} <Icon name="check" />
              </button>
            </footer>
          </section>
        </div>
      )}
    </>
  );
}
