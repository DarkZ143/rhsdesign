import { CareTeamChat } from "@/components/care-team-chat";
import { LUCKY_AI_LANGUAGE_STORAGE_KEY } from "@/lib/localization/app_language";
import { RhsLanguageProvider } from "@/lib/localization/app_language_provider";
import { companyInfo, plans } from "@/lib/site-content";

export function FloatingSupport() {
  return (
    <RhsLanguageProvider updateDocumentLanguage={false} storageKey={LUCKY_AI_LANGUAGE_STORAGE_KEY}>
      <CareTeamChat plans={plans} whatsapp={companyInfo.whatsapp} />
    </RhsLanguageProvider>
  );
}
