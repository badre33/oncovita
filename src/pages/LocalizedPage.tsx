import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { content } from "@/data/localizedContent";
import { languages, localizedPaths, type Language, type PageKind } from "@/lib/localization";
import { applySeo } from "@/lib/seo";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import doctor from "@/assets/dr-founder.jpg";
import centre from "@/assets/hero-center.jpg";
import support from "@/assets/lelan.jpg";

export default function LocalizedPage({ locale, kind }: { locale: Exclude<Language, "fr">; kind: PageKind }) {
  const language = languages.find(item => item.code === locale)!;
  const copy = content[locale];
  const page = copy.pages[kind];
  const paths = localizedPaths[locale];
  const image = { home: centre, consultation: doctor, support }[kind];
  useEffect(() => {
    applySeo({ title: page.title, description: page.description, url: paths[kind], locale: language.og });
    const script = document.createElement("script");
    script.id = "ld-localized-page";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "WebPage",
      name: page.title, description: page.description, inLanguage: language.hreflang,
      url: `https://oncovita.ma${paths[kind]}`,
      about: { "@id": kind === "consultation" ? "https://oncovita.ma/dr-malak-rita-hajji#medecin" : "https://oncovita.ma/#clinique" },
    });
    document.head.appendChild(script);
    return () => script.remove();
  }, [kind, language, page, paths]);

  return (
    <div dir={language.dir} lang={language.hreflang} className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-20">
        <section className="section-padding gradient-warm">
          <div className="container-oncovita grid lg:grid-cols-2 items-center gap-10 lg:gap-16">
            <div>
              <h1 className="font-display text-4xl md:text-5xl leading-tight mb-6">{page.heading}</h1>
              <p className="text-lg leading-relaxed text-muted-foreground mb-8">{page.intro}</p>
              <div className="flex flex-wrap gap-3">
                <Button asChild><a href="#contact">{copy.contact}</a></Button>
                <Button asChild variant="outline" className="max-w-full h-auto min-h-10 whitespace-normal py-2"><Link to={kind === "consultation" ? paths.support : paths.consultation}>{copy.navigation[kind === "consultation" ? "support" : "consultation"]}</Link></Button>
              </div>
            </div>
            <img src={image} alt={kind === "consultation" ? "Dr Malak Rita Hajji" : "Oncovita"} className="w-full max-h-[540px] object-cover rounded-2xl shadow-card" />
          </div>
        </section>
        {kind !== "support" && <section className="section-padding">
          <div className="container-oncovita max-w-5xl">
            <h2 className="font-display text-3xl md:text-4xl mb-8">{copy.domainsTitle}</h2>
            <ul className="grid sm:grid-cols-2 gap-4 mb-12">
              {copy.domains.map(domain => <li key={domain} className="rounded-xl p-5 bg-card border border-border">{domain}</li>)}
            </ul>
            <h2 className="font-display text-3xl mb-4">{copy.treatmentsTitle}</h2>
            <p className="leading-relaxed text-muted-foreground mb-10">{copy.treatments}</p>
            <h2 className="font-display text-3xl mb-4">{copy.visitTitle}</h2>
            <p className="leading-relaxed text-muted-foreground">{copy.visit}</p>
          </div>
        </section>}
        {kind !== "consultation" && <section className="section-padding gradient-teal">
          <div className="container-oncovita max-w-5xl">
            <h2 className="font-display text-3xl md:text-4xl mb-8">{copy.supportTitle}</h2>
            <ul className="grid sm:grid-cols-2 gap-4 mb-8">
              {copy.support.map(item => <li key={item} className="rounded-xl p-5 bg-card border border-border">{item}</li>)}
            </ul>
            <p className="leading-relaxed text-muted-foreground">{copy.supportNote}</p>
          </div>
        </section>}
        <section id="contact" className="section-padding scroll-mt-24">
          <div className="container-oncovita max-w-5xl">
            <h2 className="font-display text-3xl md:text-4xl mb-6">{copy.contact}</h2>
            <p className="mb-3">{copy.address}</p>
            <p className="text-muted-foreground mb-6">{copy.hours}</p>
            <div className="flex flex-wrap gap-3 items-center">
              <Button asChild className="max-w-full h-auto min-h-10 whitespace-normal py-2 flex-wrap"><a href="tel:+212522980719"><Phone size={16} /> {copy.call} <bdi>+212 5 22 98 07 19</bdi></a></Button>
              <Button asChild variant="outline"><a href={`https://wa.me/212669337548?text=${encodeURIComponent(copy.message)}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> {copy.whatsapp}</a></Button>
              <Button asChild variant="link" className="max-w-full h-auto min-h-10 whitespace-normal py-2"><a href="https://www.google.com/maps?cid=8005262096987155602" target="_blank" rel="noopener noreferrer"><MapPin size={16} /> {copy.maps}</a></Button>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-foreground text-primary-foreground p-8">
        <div className="container-oncovita flex flex-wrap justify-between items-center gap-6">
          <p>Oncovita · Dr Malak Rita Hajji</p>
          <nav className="flex flex-wrap gap-5">{Object.entries(paths).map(([key, path]) => <Link key={path} to={path}>{copy.navigation[key as PageKind]}</Link>)}</nav>
        </div>
      </footer>
    </div>
  );
}
