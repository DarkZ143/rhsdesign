"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  DEFAULT_LANGUAGE, LANGUAGE_STORAGE_KEY, RHS_LANGUAGES, getLanguage,
  hasStarterTranslations, loadLanguage, resolveLanguage, saveLanguage, translate,
} from "./app_language";
import type { Language, LanguageCode, TranslationParams } from "./app_language";

type LanguageContextValue = {
  language: Language;
  ready: boolean;
  setLanguage: (code: LanguageCode) => boolean;
  t: (key: string, params?: TranslationParams) => string;
};
const LanguageContext = createContext<LanguageContextValue | null>(null);

/** Scope a language preference to the wrapped UI; server and first browser render match. */
export function RhsLanguageProvider({
  children,
  initialLanguage = DEFAULT_LANGUAGE,
  updateDocumentLanguage = true,
  storageKey = LANGUAGE_STORAGE_KEY,
}: {
  children: ReactNode;
  initialLanguage?: LanguageCode;
  updateDocumentLanguage?: boolean;
  storageKey?: string;
}) {
  const [code, setCode] = useState<LanguageCode>(initialLanguage);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setCode(loadLanguage(storageKey));
    setReady(true);
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) setCode(loadLanguage(storageKey));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [storageKey]);
  const language = getLanguage(code);
  useEffect(() => {
    if (!updateDocumentLanguage) return;
    const root = document.documentElement;
    root.lang = language.code;
    root.dir = language.dir;
  }, [language, updateDocumentLanguage]);
  const setLanguage = useCallback((next: LanguageCode) => {
    const resolved = resolveLanguage(next);
    if (!resolved) return false;
    setCode(resolved);
    return saveLanguage(resolved, storageKey);
  }, [storageKey]);
  const t = useCallback((key: string, params?: TranslationParams) => translate(code, key, params), [code]);
  const value = useMemo(() => ({ language, ready, setLanguage, t }), [language, ready, setLanguage, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useRhsLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useRhsLanguage must be used within RhsLanguageProvider");
  return context;
}

/** Accessible, searchable selector. Tailwind CSS classes provide light/dark styling. */
export function RhsLanguageSelector({ className = "" }: { className?: string }) {
  const { language, ready, setLanguage, t } = useRhsLanguage();
  const [query, setQuery] = useState("");
  const [storageFailed, setStorageFailed] = useState(false);
  const normalized = query.trim().toLowerCase();
  const filtered = RHS_LANGUAGES.filter((item) =>
    `${item.name} ${item.nativeName} ${item.code}`.toLowerCase().includes(normalized));
  return (
    <section className={`w-full max-w-lg rounded-3xl border border-emerald-100 bg-white/90 p-5 shadow-sm dark:border-emerald-900 dark:bg-slate-950 ${className}`}>
      <h2 className="text-xl font-bold text-emerald-950 dark:text-emerald-100">{t("language")}</h2>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t("choose_language")}</p>
      <input type="search" aria-label={t("search_language")} placeholder={t("search_language")}
        value={query} onChange={(event) => setQuery(event.target.value)}
        className="my-4 w-full rounded-xl border border-slate-300 bg-transparent px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:text-white" />
      {storageFailed && <p role="alert" className="mb-3 text-sm text-amber-700 dark:text-amber-300">{t("save_error")}</p>}
      <fieldset disabled={!ready} className="m-0 min-w-0 border-0 p-0">
        <legend className="sr-only">{t("choose_language")}</legend>
        <div className="max-h-96 space-y-2 overflow-y-auto p-1">
          {filtered.length === 0 && <p className="p-4 text-center text-slate-600 dark:text-slate-300">{t("no_results")}</p>}
          {filtered.map((item) => {
            const selected = language.code === item.code;
            return (
              <label key={item.code} className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3 focus-within:ring-2 focus-within:ring-emerald-500 ${selected ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950" : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"}`}>
                <input type="radio" name="rhs-language" value={item.code} checked={selected}
                  onChange={() => setStorageFailed(!setLanguage(item.code))} className="h-4 w-4 accent-emerald-600" />
                <span className="min-w-0 flex-1">
                  <span lang={item.code} dir={item.dir} className="block font-semibold text-slate-900 dark:text-white">{item.nativeName}</span>
                  <span className="block text-xs text-slate-600 dark:text-slate-300" lang="en">{item.name}{hasStarterTranslations(item.code) ? "" : " · English app-text fallback"}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </section>
  );
}
