export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role?: string;
  text: string;
  stars: number;
  avatar?: string;
  highlight?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "hassan-b",
    name: "Hassan B.",
    company: "PME Rabat",
    role: "Directeur Commercial",
    text: "I TEC WEB a transformé notre présence digitale en 3 mois. Trafic +180%. Une équipe réactive et orientée résultats.",
    stars: 5,
    highlight: "Trafic +180% en 3 mois",
  },
  {
    id: "sophie-d",
    name: "Sophie D.",
    company: "Startup Française",
    role: "CEO & Co-fondatrice",
    text: "Équipe réactive, livrables de qualité. Notre SaaS est opérationnel en 8 semaines. Communication fluide et professionnelle.",
    stars: 5,
    highlight: "SaaS lancé en 8 semaines",
  },
  {
    id: "karim-a",
    name: "Karim A.",
    company: "E-commerce Maroc",
    role: "Fondateur",
    text: "Notre boutique en ligne génère maintenant 3x plus de ventes. ROI exceptionnel, je recommande sans hésiter.",
    stars: 5,
    highlight: "Ventes multipliées par 3",
  },
  {
    id: "amina-r",
    name: "Amina R.",
    company: "Cabinet Conseil Casablanca",
    role: "Directrice Générale",
    text: "Le CRM sur mesure développé par I TEC WEB a révolutionné notre gestion client. Nous avons réduit notre temps de suivi de 40% et amélioré notre taux de conversion.",
    stars: 5,
    highlight: "-40% de temps de suivi",
  },
  {
    id: "pierre-m",
    name: "Pierre M.",
    company: "Agence Immobilière, Bruxelles",
    role: "Gérant",
    text: "Un site web moderne, rapide et parfaitement optimisé pour Google. L'équipe I TEC WEB a compris notre secteur et livré un projet qui dépasse nos attentes.",
    stars: 5,
    highlight: "Refonte premium + SEO solide",
  },
];
