import eventOctobreRose from "@/assets/event-octobre-rose.jpg";
import photoA from "@/assets/event-yoga-relaxation.jpeg";
import photoB from "@/assets/event-yoga-mouvement.jpeg";
import photoC from "@/assets/event-table-parole.jpeg";
import photoD from "@/assets/event-equipe-oncovita.jpeg";
import roseDarzhor1 from "@/assets/event-octobre-rose-darzhor-1.jpg";
import roseLittoral from "@/assets/event-octobre-rose-littoral.jpg";
import roseEntreprise3 from "@/assets/event-octobre-rose-entreprise-3.jpg";
import roseEntreprise4 from "@/assets/event-octobre-rose-entreprise-4.jpg";
import roseDarzhor5 from "@/assets/event-octobre-rose-darzhor-5.jpg";
import roseRadisson from "@/assets/event-octobre-rose-radisson.jpg";
import roseCfcim from "@/assets/event-octobre-rose-cfcim.jpg";
import curie1 from "@/assets/event-curietherapie-1.jpg";
import curie2 from "@/assets/event-curietherapie-2.jpg";
import curie3 from "@/assets/event-curietherapie-3.jpg";
import belkhayat1 from "@/assets/event-belkhayat-1.jpg";
import belkhayat2 from "@/assets/event-belkhayat-2.jpg";
import shooting1 from "@/assets/event-shooting-1.jpg";
import shooting2 from "@/assets/event-shooting-2.jpg";
import decorOncovita from "@/assets/event-decor-oncovita.jpg";
import yogaRire from "@/assets/event-yoga-rire.jpg";
import meditationMalak from "@/assets/event-meditation-malak.jpg";
import dell1 from "@/assets/event-dell-novembre-bleu-1.jpg";
import dell2 from "@/assets/event-dell-novembre-bleu-2.jpg";
import dell4 from "@/assets/event-dell-novembre-bleu-4.jpg";
import bourse1 from "@/assets/event-bourse-casablanca-1.jpg";
import bourse2 from "@/assets/event-bourse-casablanca-2.jpg";
import bourse3 from "@/assets/event-bourse-casablanca-3.jpg";
import bourse4 from "@/assets/event-bourse-casablanca-4.jpg";
import bourse5 from "@/assets/event-bourse-casablanca-5.jpg";

export type EventCategory =
  | "Sensibilisation"
  | "Yoga & Bien-être"
  | "Table de parole"
  | "Conférence"
  | "Intervention extérieure"
  | "Média"
  | "Vie du Centre"
  | "Pratique médicale";

export interface EventImage {
  src: string;
  alt: string;
}

export interface OncovitaEvent {
  slug: string;
  title: string;
  category: EventCategory;
  date: string; // ISO
  location: string;
  image: string; // cover
  imageAlt: string;
  images?: EventImage[]; // gallery
  excerpt: string;
  description: string;
  highlights?: string[];
  featured?: boolean;
  video?: { src: string; poster: string; duration: string; title: string };
}

export const events: OncovitaEvent[] = [
  {
    slug: "conference-novembre-bleu-dell-technologies",
    title: "Novembre bleu : conférence sur le cancer de la prostate chez Dell Technologies",
    category: "Conférence",
    date: "2026-11-26",
    location: "Dell Technologies, Casablanca",
    image: dell1,
    imageAlt:
      "Le Dr Malak Rita Hajji, onco-radiothérapeute, pendant sa conférence Novembre bleu chez Dell Technologies",
    images: [
      { src: dell1, alt: "Le Dr Malak Rita Hajji, onco-radiothérapeute, pendant sa conférence Novembre bleu chez Dell Technologies" },
      { src: dell2, alt: "Collaborateurs de Dell Technologies réunis pour la conférence Novembre bleu du Dr Malak Rita Hajji" },
      { src: dell4, alt: "Photo de groupe avec les équipes de Dell Technologies après la conférence Novembre bleu" },
    ],
    excerpt:
      "Pour Novembre bleu, le Dr Malak Rita Hajji est intervenue chez Dell Technologies sur la santé des hommes et le cancer de la prostate.",
    description:
      "Pour Novembre bleu, le mois de sensibilisation à la santé des hommes, le Dr Malak Rita Hajji, onco-radiothérapeute et fondatrice d'Oncovita, est intervenue chez Dell Technologies sur le cancer de la prostate. Son objectif : ne pas banaliser, mais vulgariser, pour lever les tabous autour de cette maladie. Au début, le cancer de la prostate ne donne souvent aucun symptôme. Le dépistage se discute avec son médecin dès 50 ans, et dès 45 ans en cas d'antécédents familiaux. Le PSA est une simple prise de sang. Merci à Dell Technologies pour son accueil et à tous les participants pour leurs questions.",
    highlights: [
      "Conférence animée par le Dr Malak Rita Hajji",
      "Cancer de la prostate : comprendre, repérer tôt, en parler",
      "Le dépistage se discute dès 50 ans, dès 45 ans en cas d'antécédents familiaux",
      "Questions-réponses avec les collaborateurs",
    ],
    featured: true,
    video: {
      src: "/videos/conference-dell.mp4",
      poster: "/videos/conference-dell.jpg",
      duration: "PT1M21S",
      title: "Novembre bleu chez Dell Technologies : le Dr Malak Rita Hajji parle du cancer de la prostate",
    },
  },
  {
    slug: "conference-depistage-cancer-du-sein-bourse-de-casablanca",
    title: "Dépistage précoce du cancer du sein : conférence à la Bourse de Casablanca",
    category: "Conférence",
    date: "2026-11-11",
    location: "Groupe Bourse de Casablanca, Casablanca",
    image: bourse1,
    imageAlt:
      "Le Dr Malak Rita Hajji présente « Dépistage précoce du cancer du sein : agir à temps » aux collaborateurs du groupe Bourse de Casablanca",
    images: [
      {
        src: bourse1,
        alt: "Le Dr Malak Rita Hajji, onco-radiothérapeute, pendant sa conférence sur le dépistage précoce du cancer du sein à la Bourse de Casablanca",
      },
      {
        src: bourse2,
        alt: "Présentation « Dépistage précoce du cancer du sein : agir à temps » par le Dr Malak Rita Hajji",
      },
      {
        src: bourse3,
        alt: "Collaborateurs du groupe Bourse de Casablanca réunis pour la conférence de sensibilisation au cancer du sein",
      },
      {
        src: bourse4,
        alt: "Accueil de la conférence de sensibilisation au cancer du sein au groupe Bourse de Casablanca",
      },
      {
        src: bourse5,
        alt: "Décor ruban rose de la conférence de sensibilisation au cancer du sein au groupe Bourse de Casablanca",
      },
    ],
    excerpt:
      "Le Dr Malak Rita Hajji est intervenue auprès des collaborateurs du groupe Bourse de Casablanca sur le dépistage précoce du cancer du sein.",
    description:
      "Sensibiliser au dépistage fait pleinement partie de la mission d'Oncovita. C'est dans cette démarche que le Dr Malak Rita Hajji, onco-radiothérapeute et fondatrice d'Oncovita, a animé une conférence intitulée « Dépistage précoce du cancer du sein : agir à temps » auprès des collaborateurs du groupe Bourse de Casablanca. Elle y a expliqué l'intérêt d'un diagnostic précoce, les examens de dépistage et l'importance de l'accompagnement du patient pendant et après les traitements. Un temps de questions a permis aux participants d'échanger directement avec elle. Merci au groupe Bourse de Casablanca pour son accueil et son engagement en faveur de la santé de ses équipes.",
    highlights: [
      "Conférence animée par le Dr Malak Rita Hajji",
      "Dépistage précoce du cancer du sein : pourquoi et comment",
      "Présentation de l'oncologie intégrative et des soins de support",
      "Questions-réponses avec les collaborateurs",
    ],
    video: {
      src: "/videos/conference-bourse.mp4",
      poster: "/videos/conference-bourse.jpg",
      duration: "PT1M10S",
      title: "Dépistage précoce du cancer du sein : le Dr Malak Rita Hajji à la Bourse de Casablanca",
    },
  },
  {
    slug: "octobre-rose-2025",
    title: "Octobre Rose : sensibilisation au cancer du sein en entreprise",
    category: "Sensibilisation",
    date: "2025-10-15",
    location: "Casablanca",
    image: roseDarzhor1,
    imageAlt:
      "Octobre Rose : Dr Malak Rita Hajji et l'équipe Oncovita lors d'un atelier de sensibilisation au cancer du sein en entreprise à Casablanca",
    images: [
      {
        src: roseDarzhor1,
        alt: "Atelier Octobre Rose animé par le Dr Malak Rita Hajji avec l'association Dar Zhor",
      },
      {
        src: roseLittoral,
        alt: "Octobre Rose à la Clinique Le Littoral (groupe Oncorad), Casablanca : équipe soignante mobilisée pour la sensibilisation au cancer du sein",
      },
      {
        src: roseEntreprise3,
        alt: "Atelier Octobre Rose en entreprise à Casablanca : collaboratrices réunies autour du dépistage du cancer du sein",
      },
      {
        src: roseEntreprise4,
        alt: "Table ronde Octobre Rose en entreprise avec l'équipe Oncovita et le groupe Oncorad",
      },
      {
        src: roseDarzhor5,
        alt: "Photo de groupe d'un atelier Octobre Rose en entreprise animé par Oncovita avec l'association Dar Zhor",
      },
      {
        src: roseRadisson,
        alt: "Conférence Octobre Rose « Le cancer du sein, parlons-en » animée par le Dr Malak Rita Hajji au Radisson, en partenariat avec Oncorad",
      },
      {
        src: roseCfcim,
        alt: "Dr Malak Rita Hajji à la 3e édition Octobre Rose « Cancer et vie professionnelle » avec la CFCIM, Dar Zhor et le groupe Oncorad",
      },
    ],
    excerpt:
      "Tout au long d'octobre, le Dr Malak Rita Hajji et l'équipe Oncovita interviennent dans les entreprises de Casablanca pour sensibiliser au dépistage précoce du cancer du sein.",
    description:
      "Pendant tout le mois d'Octobre Rose, Oncovita se mobilise au cœur des entreprises marocaines : ateliers de sensibilisation, démonstrations d'autopalpation, échanges sur le dépistage précoce et temps de questions-réponses. Ces rencontres, menées notamment à la Clinique Le Littoral (groupe Oncorad) et avec l'association Dar Zhor, rassemblent les équipes féminines autour d'un message essentiel : détecter tôt, c'est mieux soigner.",
    highlights: [
      "Interventions en entreprise à Casablanca",
      "Mobilisation à la Clinique Le Littoral (groupe Oncorad)",
      "Partenariat avec l'association Dar Zhor",
      "Démonstrations d'autopalpation et échanges avec le Dr Malak Rita Hajji",
    ],
  },
  {
    slug: "sabahiyates-emission-tv",
    title: "Émission Sabahiyates au Centre Oncovita",
    category: "Média",
    date: "2025-10-08",
    location: "Centre Oncovita, Casablanca",
    image: photoA,
    imageAlt:
      "L'équipe de l'émission Sabahiyates (2M) en tournage au Centre Oncovita, à la découverte du parcours de soins intégratifs",
    images: [
      {
        src: photoA,
        alt: "Tournage de l'émission Sabahiyates au Centre Oncovita avec le Dr Malak Rita Hajji",
      },
      {
        src: photoB,
        alt: "L'équipe de Sabahiyates expérimente le parcours de soins du Centre Oncovita",
      },
    ],
    excerpt:
      "L'équipe de Sabahiyates est venue au Centre Oncovita pour découvrir et expérimenter notre parcours de soins intégratifs.",
    description:
      "L'équipe de l'émission Sabahiyates s'est rendue au Centre Oncovita pour vivre de l'intérieur le parcours de soins intégratifs proposé aux patientes. Une immersion pédagogique pour faire découvrir au grand public marocain l'approche d'Oncovita : prendre soin du corps et de l'esprit, au-delà du seul traitement médical.",
    highlights: [
      "Immersion dans le parcours de soins intégratifs",
      "Découverte du Centre et de son équipe",
      "Sensibilisation grand public sur une chaîne nationale",
    ],
  },
  {
    slug: "atelier-nexia-morocco",
    title: "Atelier de sensibilisation avec Nexia Morocco",
    category: "Sensibilisation",
    date: "2025-10-20",
    location: "Centre Oncovita, Casablanca",
    image: photoC,
    imageAlt:
      "Les collaboratrices de Nexia Morocco accueillies au Centre Oncovita pour un atelier de sensibilisation au cancer du sein",
    images: [
      {
        src: photoC,
        alt: "Échange avec les collaboratrices de Nexia Morocco au Centre Oncovita pour la sensibilisation au cancer du sein",
      },
      {
        src: photoD,
        alt: "Atelier Oncovita au Centre avec l'équipe féminine de Nexia Morocco : sensibilisation et dépistage",
      },
    ],
    excerpt:
      "Les collaboratrices de Nexia Morocco ont été accueillies au Centre Oncovita pour un atelier dédié au dépistage et à la prévention.",
    description:
      "Dans le cadre d'Octobre Rose, les collaboratrices du cabinet Nexia Morocco ont été reçues au Centre Oncovita pour un atelier de sensibilisation animé par le Dr Malak Rita Hajji. Au programme : informations sur le dépistage précoce, gestes d'autopalpation, échanges sur les facteurs de risque et temps de questions-réponses dans un cadre convivial et bienveillant.",
    highlights: [
      "Accueil au Centre Oncovita",
      "Sensibilisation au dépistage précoce",
      "Démonstration des gestes d'autopalpation",
      "Échange ouvert avec les collaboratrices de Nexia Morocco",
    ],
  },
  {
    slug: "curietherapie-littoral-oncorad",
    title: "Curiethérapie du cancer du sein à la Clinique Le Littoral",
    category: "Pratique médicale",
    date: "2025-09-10",
    location: "Clinique Le Littoral (groupe Oncorad), Casablanca",
    image: curie1,
    imageAlt:
      "Le Dr Malak Rita Hajji en intervention de curiethérapie pour un cancer du sein à la Clinique Le Littoral (groupe Oncorad), Casablanca",
    images: [
      {
        src: curie1,
        alt: "Dr Malak Rita Hajji au bloc opératoire pendant une curiethérapie du sein, Clinique Le Littoral (groupe Oncorad)",
      },
      {
        src: curie2,
        alt: "Bloc de curiethérapie à la Clinique Le Littoral : équipe soignante du groupe Oncorad aux côtés du Dr Malak Rita Hajji",
      },
      {
        src: curie3,
        alt: "Préparation et planification de la curiethérapie du sein avec l'équipe d'oncologie du groupe Oncorad",
      },
    ],
    excerpt:
      "Le Dr Malak Rita Hajji intervient à la Clinique Le Littoral du groupe Oncorad pour une curiethérapie dans la prise en charge d'un cancer du sein.",
    description:
      "À la Clinique Le Littoral, où elle exerce au sein du groupe Oncorad, le Dr Malak Rita Hajji réalise une curiethérapie pour le traitement d'un cancer du sein. Cette technique de radiothérapie de haute précision, intégrée au parcours de soins, permet de cibler la zone à traiter tout en préservant les tissus sains environnants.",
    highlights: [
      "Curiethérapie du sein",
      "Intervention au sein du groupe Oncorad",
      "Clinique Le Littoral, Casablanca",
      "Précision et préservation des tissus sains",
    ],
  },
  {
    slug: "rencontre-dr-belkhayat-zougari",
    title: "Rencontre avec le Dr Ghita Belkhayat Zougari au Centre Oncovita",
    category: "Conférence",
    date: "2025-02-12",
    location: "Centre Oncovita, Casablanca",
    image: belkhayat1,
    imageAlt:
      "Soirée d'échange au Centre Oncovita avec le Dr Ghita Belkhayat Zougari et le Dr Malak Rita Hajji",
    images: [
      {
        src: belkhayat1,
        alt: "Patientes et invitées réunies au Centre Oncovita pour une rencontre avec le Dr Ghita Belkhayat Zougari",
      },
      {
        src: belkhayat2,
        alt: "Dr Malak Rita Hajji et Dr Ghita Belkhayat Zougari prenant la parole au Centre Oncovita lors d'une rencontre dédiée aux patientes",
      },
    ],
    excerpt:
      "Une soirée d'échange au Centre Oncovita avec le Dr Ghita Belkhayat Zougari, autour des patientes et de l'accompagnement intégratif.",
    description:
      "Le Centre Oncovita a accueilli le Dr Ghita Belkhayat Zougari pour une rencontre intimiste avec les patientes et leurs proches. Un temps d'écoute, de partage et d'information, fidèle à l'esprit Oncovita : prendre soin du corps et de l'esprit, ensemble.",
    highlights: [
      "Rencontre avec le Dr Ghita Belkhayat Zougari",
      "Échange ouvert avec les patientes",
      "Soirée au Centre Oncovita",
    ],
  },
  {
    slug: "shooting-oncovita",
    title: "Shooting photo au Centre Oncovita",
    category: "Vie du Centre",
    date: "2025-06-20",
    location: "Centre Oncovita, Casablanca",
    image: shooting1,
    imageAlt:
      "Coulisses d'un shooting photo au Centre Oncovita avec le Dr Malak Rita Hajji",
    images: [
      {
        src: shooting1,
        alt: "Dr Malak Rita Hajji avec l'équipe du shooting photo dans son cabinet au Centre Oncovita",
      },
      {
        src: shooting2,
        alt: "Coulisses du tournage au Centre Oncovita : Dr Malak Rita Hajji à son bureau pendant la prise de vue",
      },
    ],
    excerpt:
      "Coulisses d'un shooting au Centre Oncovita, pour donner à voir l'esprit du lieu et celles et ceux qui l'animent.",
    description:
      "Le temps d'une journée, le Centre Oncovita s'est transformé en plateau pour un shooting photo et vidéo. L'occasion de capturer l'âme du lieu, l'attention portée aux détails et la complicité de l'équipe qui accompagne chaque patiente au quotidien.",
    highlights: [
      "Shooting photo et vidéo au Centre",
      "Cabinet du Dr Malak Rita Hajji",
      "Coulisses et équipe technique",
    ],
  },
  {
    slug: "yoga-du-rire",
    title: "Séance de yoga du rire au Centre Oncovita",
    category: "Yoga & Bien-être",
    date: "2025-07-12",
    location: "Centre Oncovita, Casablanca",
    image: yogaRire,
    imageAlt:
      "Séance de yoga du rire au Centre Oncovita : patientes les bras levés sous le logo papillon Oncovita",
    images: [
      {
        src: yogaRire,
        alt: "Patientes participant à une séance de yoga du rire dans l'espace bien-être du Centre Oncovita à Casablanca",
      },
    ],
    excerpt:
      "Une séance de yoga du rire au Centre Oncovita, pour relâcher les tensions et retrouver de la légèreté.",
    description:
      "Au Centre Oncovita, le yoga du rire fait partie des ateliers proposés aux patientes pour libérer les tensions, oxygéner le corps et nourrir l'esprit. Un moment de partage, de complicité et de joie simple, fidèle à la philosophie d'Oncovita : prendre soin du corps et de l'esprit.",
    highlights: [
      "Atelier de yoga du rire",
      "Espace bien-être du Centre Oncovita",
      "Lâcher-prise et joie partagée",
    ],
  },
  {
    slug: "meditation-dr-malak",
    title: "Séance de méditation guidée par le Dr Malak Rita Hajji",
    category: "Yoga & Bien-être",
    date: "2025-07-18",
    location: "Centre Oncovita, Casablanca",
    image: meditationMalak,
    imageAlt:
      "Dr Malak Rita Hajji guidant une séance de méditation avec ses patientes au Centre Oncovita",
    images: [
      {
        src: meditationMalak,
        alt: "Dr Malak Rita Hajji assise face à ses patientes lors d'une séance de méditation au Centre Oncovita, Casablanca",
      },
    ],
    excerpt:
      "Une séance de méditation au Centre Oncovita, guidée par le Dr Malak Rita Hajji aux côtés de ses patientes.",
    description:
      "Au cœur du Centre Oncovita, le Dr Malak Rita Hajji accompagne ses patientes lors d'une séance de méditation. Un temps suspendu, baigné de lumière naturelle, pour apaiser le mental, renouer avec le souffle et soutenir le parcours de soins par une présence attentive et bienveillante.",
    highlights: [
      "Méditation guidée par le Dr Malak Rita Hajji",
      "Espace bien-être du Centre Oncovita",
      "Apaisement du corps et de l'esprit",
    ],
  },
  {
    slug: "decor-centre-oncovita",
    title: "Au Centre Oncovita",
    category: "Vie du Centre",
    date: "2025-05-05",
    location: "Centre Oncovita, Casablanca",
    image: decorOncovita,
    imageAlt:
      "Détail de l'accueil du Centre Oncovita : papillon lumineux et bouquet de fleurs sur le comptoir en marbre",
    images: [
      {
        src: decorOncovita,
        alt: "Comptoir d'accueil du Centre Oncovita avec son papillon emblématique en néon bleu et un bouquet de fleurs",
      },
    ],
    excerpt:
      "Un détail du Centre Oncovita.",
    description:
      "Un détail du Centre Oncovita.",
  },
];

export const featuredEvent = () => events.find((e) => e.featured) ?? events[0];

export const eventCategories: EventCategory[] = [
  "Sensibilisation",
  "Yoga & Bien-être",
  "Table de parole",
  "Conférence",
  "Intervention extérieure",
  "Média",
  "Vie du Centre",
  "Pratique médicale",
];
