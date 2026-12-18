import blogIntegrative from "@/assets/hero-center.jpg";
import blogPrevention from "@/assets/event-octobre-rose-darzhor-5.jpg";
import blogWellbeing from "@/assets/event-yoga-relaxation.jpeg";
import blogActivity from "@/assets/histoire-oncovita.jpg";
import blogEmotional from "@/assets/event-table-parole.jpeg";
import blogSoignerAutrement from "@/assets/event-meditation-malak.jpg";
import bureauConsultation from "@/assets/bureau-consultation.jpg";
import conferenceSein from "@/assets/event-bourse-casablanca-2.jpg";
import conferenceProstate from "@/assets/event-dell-novembre-bleu-1.jpg";

export type BlogCategory = "Regard Médical" | "Sensibilisation" | "Accompagnement" | "Prévention";

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  category: BlogCategory;
  image: string;
  imageAlt: string;
  date: string;
  readingTime: string;
  metaDescription: string;
  keywords: string[];
  excerpt: string;
  content: BlogContentBlock[];
}

export type BlogContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export const blogPosts: BlogPost[] = [
  {
    slug: "cancer-de-la-prostate-depistage",
    title: "Cancer de la prostate : à quel âge en parler à son médecin",
    subtitle: "Un cancer souvent silencieux au début, que l'on peut repérer tôt",
    category: "Prévention",
    image: conferenceProstate,
    imageAlt: "Le Dr Malak Rita Hajji, onco-radiothérapeute, pendant une conférence sur le cancer de la prostate",
    date: "2026-12-05",
    readingTime: "5 min",
    metaDescription:
      "Cancer de la prostate au Maroc : à quel âge parler du dépistage, le rôle du PSA, les signes qui doivent faire consulter et les traitements possibles. Oncovita, Casablanca.",
    keywords: [
      "cancer de la prostate Maroc",
      "dépistage cancer de la prostate",
      "PSA prostate",
      "radiothérapie prostate Casablanca",
      "Novembre bleu",
      "onco-radiothérapeute Casablanca",
    ],
    excerpt:
      "Au début, le cancer de la prostate ne donne souvent aucun symptôme. Le dépistage se discute avec son médecin dès 50 ans, et plus tôt en cas d'antécédents familiaux.",
    content: [
      {
        type: "p",
        text: "Le cancer de la prostate est le deuxième cancer le plus fréquent chez l'homme au Maroc, après le cancer du poumon. Selon le Centre international de recherche sur le cancer (CIRC, OMS), on compte environ 3 500 nouveaux cas chaque année, soit à peu près un cancer sur six chez l'homme.",
      },
      { type: "h2", text: "Au début, il ne donne souvent aucun symptôme" },
      {
        type: "p",
        text: "La prostate est une petite glande située sous la vessie, autour de l'urètre. Quand un cancer s'y développe, il reste souvent silencieux pendant longtemps : les signes urinaires apparaissent plutôt à un stade avancé. C'est pour cette raison qu'il est utile d'en parler avec son médecin avant d'avoir des symptômes.",
      },
      {
        type: "p",
        text: "Le risque augmente avec l'âge, surtout après 60 ans. Les antécédents familiaux (un père ou un frère atteint) et certaines mutations génétiques, comme BRCA2, l'augmentent aussi.",
      },
      { type: "h2", text: "Le dépistage se discute dès 50 ans, plus tôt en cas de risque" },
      {
        type: "ul",
        items: [
          "Dès 50 ans pour tous les hommes : en parler avec son médecin.",
          "Dès 45 ans en cas d'antécédents familiaux.",
          "Plus tôt encore en cas de mutation BRCA2 connue, selon l'avis du médecin.",
        ],
      },
      {
        type: "p",
        text: "Le dépistage repose sur le dosage du PSA, une simple prise de sang. Un résultat ne se lit jamais seul : le médecin le replace dans l'âge, les antécédents et son évolution dans le temps, puis décide avec le patient de la suite à donner.",
      },
      { type: "h2", text: "Certains signes doivent faire consulter sans attendre" },
      {
        type: "ul",
        items: [
          "Des troubles urinaires qui persistent.",
          "Du sang dans les urines ou dans le sperme.",
          "Une gêne ou une douleur en urinant.",
        ],
      },
      {
        type: "p",
        text: "Le plus souvent, ces signes ont une cause bénigne. Mais seul un médecin peut le confirmer : on consulte, on n'attend pas que ça passe.",
      },
      { type: "h2", text: "Détecté tôt, il se soigne généralement mieux" },
      {
        type: "p",
        text: "Selon le stade et le profil du patient, plusieurs options existent : une surveillance active pour certaines formes peu agressives, la chirurgie, la radiothérapie, parfois associée à une hormonothérapie. Le choix se fait en réunion de concertation pluridisciplinaire, puis avec le patient.",
      },
      {
        type: "p",
        text: "Le Dr Malak Rita Hajji, onco-radiothérapeute et fondatrice d'Oncovita, réalise les traitements de radiothérapie à la Clinique Le Littoral (groupe Oncorad). À Oncovita, les patients peuvent être accompagnés pendant et après le traitement : activité physique adaptée, soutien psychologique, soins de support, toujours en complément des traitements prescrits.",
      },
      {
        type: "quote",
        text: "Savoir de quoi il s'agit, pour ne plus en avoir peur.",
      },
    ],
  },
  {
    slug: "cancer-du-sein-radiotherapie",
    title: "Cancer du sein : pourquoi la radiothérapie est souvent proposée après la chirurgie",
    subtitle: "Son rôle, son déroulement et l'accompagnement possible pendant le traitement",
    category: "Regard Médical",
    image: conferenceSein,
    imageAlt: "Présentation du Dr Malak Rita Hajji sur le dépistage précoce du cancer du sein",
    date: "2026-11-27",
    readingTime: "6 min",
    metaDescription:
      "Cancer du sein et radiothérapie à Casablanca : pourquoi elle est proposée après la chirurgie, durée, déroulement des séances, effets possibles et accompagnement à Oncovita.",
    keywords: [
      "cancer du sein Casablanca",
      "radiothérapie cancer du sein",
      "radiothérapie après tumorectomie",
      "radiothérapie après mastectomie",
      "effets secondaires radiothérapie sein",
      "onco-radiothérapeute Casablanca",
    ],
    excerpt:
      "Après une chirurgie du cancer du sein, une radiothérapie est souvent proposée. Voici à quoi elle sert, comment elle se déroule et comment certains effets peuvent être anticipés.",
    content: [
      {
        type: "p",
        text: "Le traitement d'un cancer du sein associe souvent plusieurs étapes : chirurgie, radiothérapie et, selon les cas, chimiothérapie, hormonothérapie ou thérapie ciblée. Chaque plan de traitement est décidé en réunion de concertation pluridisciplinaire, en fonction des caractéristiques de la tumeur et de la situation de chaque patiente.",
      },
      { type: "h2", text: "La radiothérapie réduit le risque que le cancer revienne dans le sein" },
      {
        type: "p",
        text: "Après une chirurgie qui conserve le sein (tumorectomie), une radiothérapie du sein est généralement recommandée. Elle vise à détruire d'éventuelles cellules cancéreuses restées dans la zone opérée et diminue nettement le risque de récidive locale.",
      },
      {
        type: "p",
        text: "Après une ablation du sein (mastectomie), la radiothérapie n'est pas systématique. Elle peut être proposée selon certains critères, par exemple la taille de la tumeur ou l'atteinte des ganglions. Les ganglions proches peuvent aussi être traités lorsque c'est nécessaire.",
      },
      { type: "h2", text: "Le traitement dure le plus souvent de une à cinq semaines" },
      {
        type: "p",
        text: "Les séances ont lieu en général du lundi au vendredi. La durée totale dépend du protocole choisi : de nombreuses patientes reçoivent aujourd'hui un traitement de trois semaines environ, parfois plus court ou plus long selon la situation. Un complément de dose sur la zone opérée, appelé « boost », peut être ajouté.",
      },
      {
        type: "p",
        text: "Dans certaines situations, une curiethérapie peut être proposée. Les rayons sont alors délivrés au plus près de la zone à traiter. Votre onco-radiothérapeute vous explique quelle technique est adaptée à votre cas.",
      },
      { type: "h2", text: "Une séance dure quelques minutes et ne fait pas mal" },
      {
        type: "ul",
        items: [
          "Avant les séances, un scanner de repérage permet de définir précisément la zone à traiter.",
          "Pendant la séance, vous êtes allongée et l'appareil tourne autour de vous. L'irradiation elle-même ne dure que quelques minutes.",
          "Les rayons ne se voient pas et ne se sentent pas.",
          "Après une séance de radiothérapie externe, vous n'êtes pas radioactive : vous pouvez être en contact avec vos proches et vos enfants.",
        ],
      },
      { type: "h2", text: "Certains effets secondaires peuvent être anticipés" },
      {
        type: "p",
        text: "Les effets varient d'une patiente à l'autre. Les plus fréquents sont une rougeur de la peau du sein, comparable à un coup de soleil, et une fatigue qui peut s'installer progressivement. Le sein peut aussi être plus sensible ou légèrement gonflé. Ces effets diminuent en général dans les semaines qui suivent la fin du traitement.",
      },
      {
        type: "ul",
        items: [
          "Suivez les conseils de soins de peau donnés par votre équipe soignante, sans appliquer de produit sur la zone traitée sans son avis.",
          "Portez des vêtements amples et un soutien-gorge confortable, sans armatures.",
          "Maintenez une activité physique adaptée : elle peut aider à réduire la fatigue.",
          "Signalez toute gêne à votre équipe : elle peut adapter la prise en charge.",
        ],
      },
      { type: "h2", text: "À Oncovita, l'accompagnement complète le traitement" },
      {
        type: "p",
        text: "Le Dr Malak Rita Hajji, onco-radiothérapeute, réalise les traitements de radiothérapie à la Clinique Le Littoral (groupe Oncorad). À Oncovita, les patientes peuvent bénéficier de soins de support pendant et après le traitement : activité physique adaptée, yogathérapie, méditation, soutien psychologique. Ces accompagnements viennent en complément des traitements prescrits. Ils ne les remplacent pas.",
      },
      {
        type: "quote",
        text: "Traiter la maladie est essentiel. Accompagner la personne l'est également.",
      },
    ],
  },
  {
    slug: "radiotherapie-deroulement-traitement",
    title: "Radiothérapie : comment se déroule le traitement, étape par étape",
    subtitle: "Comprendre chaque étape pour aborder le traitement plus sereinement",
    category: "Regard Médical",
    image: bureauConsultation,
    imageAlt: "Bureau de consultation du centre Oncovita à Casablanca, où se prépare le parcours de radiothérapie",
    date: "2026-11-07",
    readingTime: "6 min",
    metaDescription:
      "Radiothérapie à Casablanca : consultation, repérage, séances à la Clinique Le Littoral, suivi et effets secondaires possibles. Les étapes expliquées par Oncovita.",
    keywords: [
      "radiothérapie Casablanca",
      "déroulement radiothérapie",
      "séance de radiothérapie",
      "effets secondaires radiothérapie",
      "onco-radiothérapeute Casablanca",
      "Clinique Le Littoral radiothérapie",
    ],
    excerpt:
      "De la première consultation au suivi après le traitement, voici comment se déroule une radiothérapie et comment certains effets peuvent être anticipés.",
    content: [
      {
        type: "p",
        text: "La radiothérapie est l'un des principaux traitements du cancer. Elle utilise des rayonnements pour détruire les cellules cancéreuses ou les empêcher de se multiplier. Selon la situation, elle peut être proposée seule ou associée à la chirurgie, à la chimiothérapie, à l'hormonothérapie ou à d'autres traitements.",
      },
      {
        type: "p",
        text: "Savoir comment se déroule le traitement aide souvent à l'aborder plus sereinement. Voici les grandes étapes d'une radiothérapie externe, la forme la plus courante.",
      },
      {
        type: "p",
        text: "Pour les patients du Dr Malak Rita Hajji, onco-radiothérapeute et fondatrice d'Oncovita, les séances de radiothérapie ont lieu à la Clinique Le Littoral (groupe Oncorad), à Casablanca, où elle exerce. L'accompagnement et les soins de support se font au centre Oncovita.",
      },
      { type: "h2", text: "La radiothérapie agit sur une zone précise du corps" },
      {
        type: "p",
        text: "La chimiothérapie circule dans tout l'organisme. La radiothérapie externe, elle, agit localement : les rayons sont dirigés vers la zone à traiter, en limitant autant que possible la dose reçue par les organes voisins.",
      },
      {
        type: "p",
        text: "Une séance est indolore : on ne sent pas les rayons. Après une séance de radiothérapie externe, le patient n'est pas radioactif et peut être en contact avec ses proches, y compris les enfants.",
      },
      { type: "h2", text: "Le traitement commence par une consultation avec l'onco-radiothérapeute" },
      {
        type: "p",
        text: "L'onco-radiothérapeute étudie le dossier médical et les examens. Il explique pourquoi la radiothérapie est proposée, ce que l'on en attend, le nombre de séances prévu et les effets secondaires possibles. C'est le bon moment pour poser toutes vos questions.",
      },
      { type: "h2", text: "Une séance de repérage prépare le traitement" },
      {
        type: "p",
        text: "Avant la première séance, un scanner est réalisé dans la position exacte qui sera utilisée pendant tout le traitement. Selon la zone traitée, des dispositifs de maintien peuvent être utilisés, comme un masque pour la tête et le cou ou un coussin moulé. De petits repères peuvent aussi être tracés sur la peau.",
      },
      {
        type: "p",
        text: "À partir de ce scanner, l'onco-radiothérapeute définit la zone à traiter et les organes à protéger. L'équipe de physique médicale calcule ensuite le plan de traitement. Cette préparation prend généralement quelques jours.",
      },
      { type: "h2", text: "Les séances durent généralement quelques minutes" },
      {
        type: "p",
        text: "Les séances ont souvent lieu du lundi au vendredi, pendant une durée qui varie selon le protocole : de quelques jours à plusieurs semaines. L'installation sur la table prend généralement plus de temps que l'irradiation elle-même.",
      },
      {
        type: "p",
        text: "Pendant la séance, le patient est seul dans la salle, mais l'équipe le surveille en permanence par caméra et peut communiquer avec lui. Il suffit de rester immobile et de respirer normalement, sauf consigne particulière.",
      },
      { type: "h2", text: "Les effets secondaires dépendent de la zone traitée" },
      {
        type: "p",
        text: "Chaque traitement est différent, et tous les patients ne ressentent pas les mêmes effets. Les plus fréquents sont une fatigue qui peut s'installer progressivement et une réaction de la peau dans la zone traitée, parfois proche d'un coup de soleil.",
      },
      {
        type: "p",
        text: "D'autres effets dépendent de la région irradiée : gêne pour avaler lors d'un traitement de la gorge, troubles digestifs ou urinaires lors d'un traitement du bassin, par exemple. La plupart s'atténuent généralement dans les semaines qui suivent la fin du traitement. Votre équipe médicale vous indiquera ceux qui concernent votre situation.",
      },
      { type: "h2", text: "Certains effets peuvent être anticipés et accompagnés" },
      {
        type: "ul",
        items: [
          "Signaler à l'équipe tout nouveau symptôme, sans attendre la consultation suivante",
          "Prendre soin de la peau de la zone traitée avec les produits conseillés par l'équipe, et ne rien appliquer juste avant une séance sans avis médical",
          "Garder une activité physique adaptée, qui peut aider à limiter la fatigue",
          "Être accompagné sur le plan nutritionnel si l'alimentation devient difficile",
          "Parler de ce que l'on ressent : un soutien psychologique fait partie de la prise en charge",
        ],
      },
      { type: "h2", text: "Un suivi a lieu pendant et après le traitement" },
      {
        type: "p",
        text: "Des consultations régulières ont lieu pendant les séances pour adapter les soins si besoin. Après la radiothérapie, un suivi est organisé pour vérifier l'efficacité du traitement et surveiller d'éventuels effets plus tardifs.",
      },
      { type: "h2", text: "À Oncovita, l'accompagnement complète le traitement" },
      {
        type: "p",
        text: "Le Dr Malak Rita Hajji, onco-radiothérapeute, réalise les traitements de radiothérapie à la Clinique Le Littoral. Elle a fondé Oncovita pour que l'accompagnement fasse pleinement partie du parcours de soins. Les soins de support proposés au centre viennent en complément des traitements prescrits. Ils ne les remplacent pas : ils visent à améliorer le confort et la qualité de vie pendant et après la radiothérapie.",
      },
      {
        type: "quote",
        text: "Traiter la maladie est essentiel. Accompagner la personne l'est également.",
      },
    ],
  },
  {
    slug: "comprendre-oncologie-integrative",
    title: "Comprendre l'oncologie intégrative : une approche globale du cancer",
    subtitle: "Une approche globale du soin au service du patient",
    category: "Regard Médical",
    image: blogIntegrative,
    imageAlt: "Accueil du centre Oncovita, centre d'oncologie intégrative à Casablanca",
    date: "2026-05-08",
    readingTime: "5 min",
    metaDescription:
      "Découvrez l'oncologie intégrative au Maroc : une approche médicale globale qui complète les traitements du cancer pour préserver la qualité de vie du patient.",
    keywords: [
      "oncologie intégrative Maroc",
      "oncologie intégrative Casablanca",
      "médecine intégrative cancer",
      "soins de support cancer Maroc",
    ],
    excerpt:
      "L'oncologie intégrative ne remplace pas les traitements conventionnels : elle les complète avec des approches validées pour mieux accompagner le patient.",
    content: [
      {
        type: "p",
        text: "Pendant longtemps, le traitement du cancer s'est concentré principalement sur la maladie elle-même : chirurgie, chimiothérapie, radiothérapie, hormonothérapie ou thérapies ciblées. Ces traitements restent aujourd'hui essentiels et constituent le socle de la prise en charge oncologique moderne.",
      },
      {
        type: "p",
        text: "Mais au fil des années, une réalité s'est imposée : le cancer ne touche jamais uniquement un organe ou une tumeur. Il impacte aussi le corps, l'équilibre émotionnel, le sommeil, l'énergie, l'alimentation, la confiance et parfois même la manière de vivre le quotidien.",
      },
      { type: "h2", text: "Une vision plus globale du soin" },
      {
        type: "p",
        text: "C'est dans cette vision plus globale qu'est née l'oncologie intégrative. Contrairement aux idées reçues, elle ne remplace pas les traitements conventionnels. Elle vient les compléter, avec des approches validées scientifiquement destinées à améliorer la qualité de vie du patient tout au long du parcours de soin.",
      },
      {
        type: "p",
        text: "Aujourd'hui, de grandes institutions internationales comme l'ASCO (American Society of Clinical Oncology) ou la Society for Integrative Oncology reconnaissent l'intérêt de certaines pratiques de support lorsqu'elles sont intégrées de manière rigoureuse et encadrée.",
      },
      { type: "h2", text: "Que recouvre concrètement l'oncologie intégrative ?" },
      {
        type: "p",
        text: "L'objectif est simple : mieux accompagner le patient dans toutes les dimensions de son parcours. L'oncologie intégrative peut inclure :",
      },
      {
        type: "ul",
        items: [
          "Une activité physique adaptée",
          "Un accompagnement nutritionnel",
          "Des techniques de gestion du stress",
          "Un soutien émotionnel et psychologique",
          "Des approches de relaxation ou de méditation",
          "Un travail sur la qualité du sommeil et le bien-être global",
        ],
      },
      {
        type: "p",
        text: "Ces approches ne prétendent pas « guérir » le cancer. Leur rôle est différent : aider le patient à mieux vivre les traitements, réduire certains effets secondaires, préserver la qualité de vie et soutenir les ressources physiques et émotionnelles.",
      },
      { type: "h2", text: "Une médecine personnalisée" },
      {
        type: "p",
        text: "Chaque patient vit la maladie différemment. C'est pourquoi l'accompagnement doit lui aussi être personnalisé. Chez Oncovita, cette approche fait partie intégrante de notre vision du soin. Nous croyons qu'une médecine moderne doit associer excellence médicale, écoute et accompagnement humain.",
      },
      {
        type: "quote",
        text: "Parce qu'au-delà de la maladie, il y a toujours une personne.",
      },
    ],
  },
  {
    slug: "depistage-precoce-cancer",
    title: "Pourquoi le dépistage précoce sauve des vies",
    subtitle: "Sensibilisation et prévention du cancer",
    category: "Sensibilisation",
    image: blogPrevention,
    imageAlt: "Atelier de sensibilisation au dépistage du cancer du sein animé par Oncovita à Casablanca",
    date: "2026-05-08",
    readingTime: "4 min",
    metaDescription:
      "Dépistage cancer au Maroc : pourquoi détecter tôt change tout. Cancer du sein, colorectal, col de l'utérus, prostate : comprendre et oser consulter.",
    keywords: [
      "dépistage cancer Maroc",
      "prévention cancer du sein",
      "prévention cancer colorectal",
      "alimentation cancer",
    ],
    excerpt:
      "Aujourd'hui, de nombreux cancers peuvent être mieux traités lorsqu'ils sont détectés précocement. La prévention reste un pilier essentiel du soin.",
    content: [
      {
        type: "p",
        text: "Parler de prévention reste essentiel lorsqu'il s'agit du cancer. Aujourd'hui, de nombreux cancers peuvent être mieux traités lorsqu'ils sont détectés précocement. Dans certains cas, le dépistage permet même d'intervenir avant que la maladie ne se développe.",
      },
      {
        type: "p",
        text: "Pourtant, beaucoup de personnes repoussent encore les examens de contrôle, souvent par peur, manque d'information ou parce qu'aucun symptôme n'est ressenti. C'est précisément là que réside l'importance de la sensibilisation.",
      },
      { type: "h2", text: "Un cancer peut évoluer en silence" },
      {
        type: "p",
        text: "Le cancer évolue parfois silencieusement pendant plusieurs mois, voire plusieurs années. Attendre l'apparition de symptômes peut retarder la prise en charge. À l'inverse, un dépistage réalisé au bon moment permet souvent des traitements plus précoces, moins lourds et plus efficaces.",
      },
      { type: "h2", text: "Les cancers où le dépistage joue un rôle majeur" },
      {
        type: "ul",
        items: [
          "Le cancer du sein",
          "Le cancer colorectal",
          "Le cancer du col de l'utérus",
          "Le cancer de la prostate dans certaines situations",
        ],
      },
      { type: "h2", text: "La prévention passe aussi par les habitudes de vie" },
      {
        type: "p",
        text: "Au-delà des examens médicaux, la prévention passe également par les habitudes de vie. L'activité physique régulière, une alimentation équilibrée, un sommeil de qualité, la réduction du tabac et de l'alcool ainsi que la gestion du stress participent à la préservation de la santé globale.",
      },
      {
        type: "p",
        text: "Il ne s'agit pas de rechercher une perfection impossible, mais d'adopter progressivement des habitudes plus favorables au bien-être et à la prévention.",
      },
      { type: "h2", text: "Informer, c'est déjà soigner" },
      {
        type: "p",
        text: "La sensibilisation joue aussi un rôle humain essentiel : permettre aux patients et à leurs proches de mieux comprendre la maladie, d'oser consulter et de ne pas rester seuls face aux inquiétudes.",
      },
      {
        type: "quote",
        text: "Parce qu'une prise en charge commence parfois bien avant le traitement.",
      },
    ],
  },
  {
    slug: "bien-etre-patient-traitement",
    title: "Bien-être du patient pendant le traitement du cancer",
    subtitle: "Préserver l'équilibre physique et émotionnel pendant le parcours de soin",
    category: "Accompagnement",
    image: blogWellbeing,
    imageAlt: "Séance de relaxation au centre Oncovita, pendant le parcours de traitement du cancer",
    date: "2026-05-08",
    readingTime: "5 min",
    metaDescription:
      "Fatigue, anxiété, perte de repères : comment préserver le bien-être du patient pendant les traitements du cancer grâce à un accompagnement intégratif.",
    keywords: [
      "fatigue cancer traitement",
      "qualité de vie cancer",
      "accompagnement cancer Casablanca",
      "soutien patient cancer",
    ],
    excerpt:
      "Au-delà des traitements, préserver l'énergie, le sommeil et l'équilibre émotionnel devient une dimension essentielle de la prise en charge.",
    content: [
      {
        type: "p",
        text: "Le traitement d'un cancer représente souvent une épreuve physique, émotionnelle et psychologique importante. Au-delà des effets des traitements eux-mêmes, de nombreux patients décrivent une fatigue profonde, une perte de repères, des moments d'anxiété ou une sensation d'isolement.",
      },
      {
        type: "p",
        text: "Chaque parcours est différent. Chaque personne vit la maladie à sa manière. Dans ce contexte, préserver le bien-être du patient devient une dimension essentielle de la prise en charge.",
      },
      { type: "h2", text: "Comprendre la fatigue liée au cancer" },
      {
        type: "p",
        text: "Pendant les traitements, le corps mobilise une grande partie de son énergie. La fatigue liée au cancer n'est pas une simple lassitude : elle peut être persistante, difficile à anticiper et parfois incomprise par l'entourage. Apprendre à écouter son corps devient alors fondamental.",
      },
      { type: "h2", text: "Des gestes simples pour mieux vivre cette période" },
      {
        type: "ul",
        items: [
          "Maintenir une activité physique adaptée lorsque cela est possible",
          "Privilégier un sommeil régulier",
          "Préserver des moments de respiration et de détente",
          "Conserver un lien social",
          "Accepter certains temps de repos sans culpabilité",
        ],
      },
      { type: "h2", text: "L'accompagnement émotionnel, un pilier du soin" },
      {
        type: "p",
        text: "L'accompagnement émotionnel joue également un rôle majeur. Parler, être écouté, exprimer ses peurs ou ses doutes permet souvent d'alléger une partie de la charge mentale liée à la maladie.",
      },
      {
        type: "p",
        text: "Les soins de support, lorsqu'ils sont intégrés au parcours de soin, peuvent contribuer à améliorer la qualité de vie du patient tout au long du traitement.",
      },
      { type: "h2", text: "Notre conviction chez Oncovita" },
      {
        type: "p",
        text: "Chez Oncovita, nous accordons une place essentielle à cette dimension humaine de l'accompagnement. Parce qu'un patient ne se résume jamais à un protocole ou à un traitement.",
      },
      {
        type: "quote",
        text: "Soigner tout en préservant ce qui reste profondément vivant : l'énergie, la dignité, le lien aux autres et la capacité d'avancer à son rythme.",
      },
    ],
  },
  {
    slug: "activite-physique-adaptee-cancer",
    title: "L'activité physique adaptée : un soin à part entière",
    subtitle: "Bouger autrement pendant et après le cancer",
    category: "Accompagnement",
    image: blogActivity,
    imageAlt: "Salle L'Élan du centre Oncovita, dédiée à l'activité physique adaptée",
    date: "2026-05-08",
    readingTime: "5 min",
    metaDescription:
      "Activité physique adaptée et cancer : pourquoi bouger, même doucement, fait partie intégrante du parcours de soin. Bénéfices, encadrement, conseils.",
    keywords: [
      "activité physique adaptée cancer",
      "APA oncologie Maroc",
      "sport et cancer Casablanca",
      "réhabilitation cancer",
    ],
    excerpt:
      "Longtemps perçu comme un effort réservé aux personnes en pleine santé, le mouvement est aujourd'hui reconnu comme un véritable allié du parcours de soin.",
    content: [
      {
        type: "p",
        text: "Pendant longtemps, le repos a été présenté comme la principale réponse à la fatigue liée au cancer. Aujourd'hui, les recherches ont changé ce regard. L'activité physique adaptée (APA), pratiquée dans un cadre sécurisé et personnalisé, est désormais reconnue comme un véritable soin de support.",
      },
      {
        type: "p",
        text: "Il ne s'agit pas de performance ni d'effort intense, mais de mouvement choisi, encadré et respectueux du rythme de chaque patient.",
      },
      { type: "h2", text: "Pourquoi bouger pendant et après un cancer ?" },
      {
        type: "p",
        text: "L'activité physique adaptée peut contribuer à :",
      },
      {
        type: "ul",
        items: [
          "Réduire la fatigue liée aux traitements",
          "Préserver la masse musculaire et la mobilité",
          "Améliorer la qualité du sommeil",
          "Soutenir le moral et diminuer l'anxiété",
          "Favoriser la récupération après les traitements",
        ],
      },
      {
        type: "p",
        text: "Plusieurs études montrent que la pratique régulière d'une activité adaptée peut également améliorer la tolérance aux traitements.",
      },
      { type: "h2", text: "Une activité toujours personnalisée" },
      {
        type: "p",
        text: "Il n'existe pas une seule façon de bouger. Tout dépend de l'état général, du type de cancer, de la phase du traitement et des envies du patient. Marche douce, exercices respiratoires, étirements, renforcement progressif : chaque programme est construit sur mesure et accompagné par un professionnel formé.",
      },
      { type: "h2", text: "Une approche essentielle chez Oncovita" },
      {
        type: "p",
        text: "Chez Oncovita, l'activité physique adaptée fait partie intégrante du parcours de soin. Elle permet aux patients de retrouver, à leur rythme, une relation apaisée avec leur corps.",
      },
      {
        type: "quote",
        text: "Bouger, ce n'est pas forcer. C'est se réapproprier son corps, en douceur.",
      },
    ],
  },
  {
    slug: "accompagnement-emotionnel-cancer",
    title: "L'accompagnement émotionnel : prendre soin de l'invisible",
    subtitle: "Soutenir le patient au-delà de la maladie",
    category: "Accompagnement",
    image: blogEmotional,
    imageAlt: "Moment d'échange et de soutien entre patients au centre Oncovita",
    date: "2026-05-08",
    readingTime: "5 min",
    metaDescription:
      "Anxiété, peur, isolement : pourquoi l'accompagnement émotionnel est essentiel pendant un cancer, et comment Oncovita l'intègre au parcours de soin.",
    keywords: [
      "soutien psychologique cancer",
      "accompagnement émotionnel cancer Maroc",
      "psycho-oncologie Casablanca",
      "anxiété cancer",
    ],
    excerpt:
      "Annoncer un diagnostic de cancer ne touche pas seulement le corps : la maladie ébranle aussi l'équilibre émotionnel et la perception de soi.",
    content: [
      {
        type: "p",
        text: "Annoncer un diagnostic de cancer ne touche jamais seulement le corps. La maladie ébranle aussi l'équilibre émotionnel, le rapport au temps, à soi-même et aux autres. De nombreux patients décrivent un mélange de peur, de colère, de tristesse, de doute, parfois de solitude.",
      },
      {
        type: "p",
        text: "Ces émotions sont normales. Elles font partie du parcours. Pourtant, elles restent souvent peu exprimées, soit par pudeur, soit par crainte d'inquiéter les proches.",
      },
      { type: "h2", text: "Pourquoi parler fait du bien" },
      {
        type: "p",
        text: "Mettre des mots sur ce que l'on traverse permet d'alléger une partie de la charge mentale liée à la maladie. L'accompagnement émotionnel ne consiste pas à effacer les émotions difficiles, mais à les accueillir et à les traverser sans rester seul.",
      },
      { type: "h2", text: "Les formes que peut prendre cet accompagnement" },
      {
        type: "ul",
        items: [
          "Des entretiens avec un psychologue formé à l'oncologie",
          "Des groupes de parole entre patients",
          "Des séances de relaxation, de sophrologie ou de méditation",
          "Un accompagnement des proches et des aidants",
        ],
      },
      { type: "h2", text: "Soutenir aussi les proches" },
      {
        type: "p",
        text: "La maladie touche également l'entourage. Conjoint, enfants, parents : eux aussi traversent des émotions complexes. Leur offrir un espace d'écoute fait partie d'une prise en charge réellement globale.",
      },
      { type: "h2", text: "Une dimension essentielle chez Oncovita" },
      {
        type: "p",
        text: "Chez Oncovita, nous considérons que prendre soin du corps ne suffit pas. L'accompagnement émotionnel est une part entière de notre approche intégrative.",
      },
      {
        type: "quote",
        text: "Soigner, c'est aussi écouter ce qui ne se voit pas.",
      },
    ],
  },
  {
    slug: "soigner-autrement-medecine-integrative",
    title: "Soigner autrement : repenser la place du patient dans le soin",
    subtitle: "Une médecine plus humaine, plus globale, plus à l'écoute",
    category: "Regard Médical",
    image: blogSoignerAutrement,
    imageAlt: "Séance de méditation guidée par le Dr Malak Rita Hajji au centre Oncovita",
    date: "2026-05-08",
    readingTime: "5 min",
    metaDescription:
      "Soigner autrement, ce n'est pas soigner moins. Découvrez la vision intégrative et humaine du soin défendue par Oncovita à Casablanca.",
    keywords: [
      "médecine intégrative Maroc",
      "soigner autrement cancer",
      "approche humaine du soin",
      "Oncovita Casablanca",
    ],
    excerpt:
      "Soigner autrement, ce n'est pas soigner moins. C'est replacer le patient au centre du parcours, dans toutes ses dimensions humaines.",
    content: [
      {
        type: "p",
        text: "Soigner autrement, ce n'est pas soigner moins. C'est soigner plus largement, en gardant la médecine au centre tout en reconnaissant que chaque patient est unique. Pendant longtemps, la médecine a été pensée autour de la maladie. Aujourd'hui, une nouvelle vision émerge : penser le soin autour de la personne.",
      },
      { type: "h2", text: "Replacer la personne au centre" },
      {
        type: "p",
        text: "Un patient n'est jamais réductible à un diagnostic, à un protocole ou à une statistique. Derrière chaque parcours, il y a une histoire, un quotidien, des proches, des inquiétudes et des espoirs. Une médecine moderne doit pouvoir tenir compte de cette réalité.",
      },
      { type: "h2", text: "Ce que signifie « soigner autrement »" },
      {
        type: "ul",
        items: [
          "Prendre le temps d'écouter avant de prescrire",
          "Associer les traitements conventionnels à des soins de support validés",
          "Considérer le bien-être émotionnel comme partie intégrante du soin",
          "Accompagner également les proches",
          "Construire un parcours personnalisé pour chaque patient",
        ],
      },
      { type: "h2", text: "Une médecine rigoureuse et humaine" },
      {
        type: "p",
        text: "Soigner autrement ne s'oppose pas à la médecine conventionnelle. Au contraire : cette approche s'appuie sur les preuves scientifiques et complète les traitements par des dimensions souvent négligées : l'écoute, l'accompagnement, la qualité de vie.",
      },
      { type: "h2", text: "La conviction d'Oncovita" },
      {
        type: "p",
        text: "Chez Oncovita, cette vision guide chacun de nos gestes. Nous croyons qu'il est possible d'offrir une médecine d'excellence sans renoncer à l'humanité du soin.",
      },
      {
        type: "quote",
        text: "Parce qu'au-delà de la maladie, il y a toujours une personne.",
      },
    ],
  },
];

export const getPostBySlug = (slug: string) =>
  blogPosts.find((p) => p.slug === slug);

export const getRelatedPosts = (slug: string, limit = 2) =>
  blogPosts.filter((p) => p.slug !== slug).slice(0, limit);
