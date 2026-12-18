import { Link, useLocation } from "react-router-dom";
import { Globe } from "lucide-react";
import { identifyPage, languages, localizedPaths } from "@/lib/localization";

export default function LanguageSwitcher() {
  const { pathname } = useLocation();
  const page = identifyPage(pathname);
  const current = page?.language ?? languages[0];
  return (
    <details key={pathname} className="relative text-sm font-body shrink-0">
      <summary className="flex items-center gap-2 cursor-pointer rounded-lg border border-border px-2 py-2 list-none">
        <Globe size={16} aria-hidden="true" /> <span lang={current.hreflang} className="max-w-24 sm:max-w-none truncate">{current.label}</span>
      </summary>
      <ul className="absolute end-0 top-full mt-2 min-w-44 bg-card border border-border rounded-lg shadow-card p-2 z-50">
        {languages.map(language => (
          <li key={language.code}>
            <Link to={localizedPaths[language.code][page?.kind ?? "home"]} lang={language.hreflang} hrefLang={language.hreflang}
              aria-current={current.code === language.code ? "true" : undefined}
              className="block rounded px-3 py-2 hover:bg-muted text-start">
              {language.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
