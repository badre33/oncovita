export const languages = [
  { code: "fr", label: "Français", hreflang: "fr", og: "fr_FR", dir: "ltr" },
  { code: "ar", label: "العربية", hreflang: "ar", og: "ar_AR", dir: "rtl" },
  { code: "darija", label: "الدارجة المغربية", hreflang: "ar-MA", og: "ar_MA", dir: "rtl" },
  { code: "en", label: "English", hreflang: "en", og: "en_GB", dir: "ltr" },
  { code: "es", label: "Español", hreflang: "es", og: "es_ES", dir: "ltr" },
] as const;

export type Language = typeof languages[number]["code"];
export type PageKind = "home" | "consultation" | "support";

export const localizedPaths: Record<Language, Record<PageKind, string>> = {
  fr: { home: "/", consultation: "/dr-malak-rita-hajji", support: "/soins-de-support" },
  ar: { home: "/ar", consultation: "/ar/consultation-oncologie", support: "/ar/soins-de-support" },
  darija: { home: "/darija", consultation: "/darija/consultation-oncologie", support: "/darija/soins-de-support" },
  en: { home: "/en", consultation: "/en/oncology-consultation", support: "/en/supportive-care" },
  es: { home: "/es", consultation: "/es/consulta-oncologica", support: "/es/cuidados-de-apoyo" },
};

export const pageKinds: PageKind[] = ["home", "consultation", "support"];

export function identifyPage(pathname: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  for (const language of languages) {
    for (const kind of pageKinds) {
      if (localizedPaths[language.code][kind] === path) return { language, kind };
    }
  }
  return undefined;
}
