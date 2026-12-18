import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { identifyPage, localizedPaths } from "@/lib/localization";
import { content } from "@/data/localizedContent";
import logoOncovita from "@/assets/logo-oncovita.png";

const frenchNavItems = [
  { label: "Accueil", path: "/" },
  { label: "Le Centre", path: "/center" },
  { label: "Consultation", path: "/dr-malak-rita-hajji" },
  { label: "Soins de support", path: "/soins-de-support" },
  { label: "Engagement", path: "/engagement" },
  { label: "Journal", path: "/journal" },
  { label: "Accès", path: "/acces" },
  { label: "Contact", path: "/contact" },
];

const Header = () => {
  const location = useLocation();
  const locale = identifyPage(location.pathname)?.language.code ?? "fr";
  const copy = locale === "fr" ? undefined : content[locale];
  const navItems = copy ? (["home", "consultation", "support"] as const).map(kind => ({ label: copy.navigation[kind], path: localizedPaths[locale][kind] })) : frenchNavItems;
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50">
      <div className="container-oncovita flex items-center justify-between h-16 md:h-20 px-4 md:px-6 lg:px-20">
        <Link to={localizedPaths[locale].home} className="flex items-center gap-3">
          <img src={logoOncovita} alt="Logo Oncovita" className="h-12 md:h-16 w-auto max-w-[120px] object-contain" />
        </Link>

        <nav className="hidden xl:flex items-center gap-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`font-body text-xs tracking-wide uppercase transition-colors duration-300 ${
                location.pathname === item.path
                  ? "text-primary font-semibold"
                  : "text-foreground/70 hover:text-primary"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            className="xl:hidden text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={copy?.menu ?? "Ouvrir le menu"} aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="xl:hidden bg-background/95 backdrop-blur-md border-b border-border animate-fade-in">
          <nav className="flex flex-col items-center gap-5 py-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`font-body text-base tracking-widest uppercase transition-colors duration-300 ${
                  location.pathname === item.path
                    ? "text-primary font-semibold"
                    : "text-foreground/70 hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
