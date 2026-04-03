import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Award,
  Target,
  Heart,
  Handshake,
  TrendingUp,
  Users,
  CheckCircle,
  ArrowRight,
  Facebook,
  Instagram,
} from "lucide-react";
import Breadcrumb from "@/components/seo/Breadcrumb";
import CTASection from "@/components/ui/CTASection";
import SchemaOrg from "@/components/seo/SchemaOrg";
import { personSchema } from "@/lib/schemas";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadata({
    title: "À Propos I TEC WEB – Fondateur Ezzahraoui Ayoub",
    description:
      "Découvrez I TEC WEB, l'agence digitale fondée par Ezzahraoui Ayoub à Rabat. Mission, valeurs, expertise et accompagnement des entreprises marocaines.",
    keywords: [
      "I TEC WEB",
      "Ezzahraoui Ayoub",
      "agence digitale Rabat",
      "fondateur agence web Maroc",
      "à propos I TEC WEB",
    ],
    slug: "a-propos",
    ogImage: "/og/a-propos-og.jpg",
    ogImageAlt: "À Propos I TEC WEB – Ezzahraoui Ayoub",
  });
}

const timeline = [
  {
    year: "2016",
    title: "Fondation de I TEC WEB",
    description:
      "Ezzahraoui Ayoub fonde I TEC WEB à Rabat avec une vision claire : offrir aux PME marocaines un accès à une expertise digitale de qualité, jusqu'alors réservée aux grandes entreprises. Les premiers projets — sites vitrines et refontes d'identités visuelles — posent les fondations d'une méthode de travail rigoureuse et orientée résultats.",
  },
  {
    year: "2018",
    title: "Les 10 premiers clients",
    description:
      "I TEC WEB atteint sa première dizaine de clients fidèles dans des secteurs variés : immobilier, restauration, santé et services B2B. Le bouche-à-oreille positif confirme la pertinence du positionnement : une agence accessible, réactive et qui tient ses promesses.",
  },
  {
    year: "2020",
    title: "Structuration & montée en expertise",
    description:
      "L'agence formalise ses processus, renforce ses pôles SEO et performance, et développe des offres SaaS et CRM sur mesure. Les premiers projets d'acquisition à fort ROI valident l'approche data-driven.",
  },
  {
    year: "2023",
    title: "Expansion vers la France et la Belgique",
    description:
      "La réputation de I TEC WEB traverse la Méditerranée. Des entreprises françaises et belges sollicitent notre équipe pour des projets web et SaaS en nearshore. Cette expansion internationale confirme la qualité de nos livrables et ouvre une nouvelle dimension à notre agence.",
  },
  {
    year: "2026",
    title: "Croissance internationale",
    description:
      "I TEC WEB consolide sa présence au Maroc et poursuit son développement international. Nouveaux marchés ciblés : États-Unis et Afrique subsaharienne francophone. L'agence renforce son expertise en IA appliquée au web et lance ses premières solutions d'automatisation marketing pour les PME marocaines.",
  },
];

const values = [
  {
    icon: Award,
    title: "Excellence",
    description:
      "Nous ne livrons pas des projets 'corrects', nous livrons des projets excellents. Chaque ligne de code, chaque visuel, chaque campagne est pensé pour être le meilleur possible dans les contraintes du projet.",
  },
  {
    icon: Heart,
    title: "Transparence",
    description:
      "Pas de jargon, pas de surprises, pas de factures cachées. Nous communiquons honnêtement sur les délais, les coûts et les résultats, même quand les nouvelles sont moins bonnes que prévu.",
  },
  {
    icon: Target,
    title: "Résultats",
    description:
      "Le digital n'est pas une fin en soi, c'est un moyen d'atteindre vos objectifs business. Chaque décision que nous prenons est guidée par l'impact mesurable sur vos ventes, vos leads ou votre notoriété.",
  },
  {
    icon: Handshake,
    title: "Partenariat",
    description:
      "Nous ne sommes pas des prestataires qui livrent et disparaissent. Nous construisons des relations long terme avec nos clients, en grandissant ensemble et en nous impliquant dans leur succès comme si c'était le nôtre.",
  },
];

const services = [
  {
    icon: Globe,
    name: "Création de site web",
    href: "/creation-site-web-rabat",
  },
  { icon: TrendingUp, name: "Agence SEO Rabat", href: "/agence-seo-rabat" },
  {
    icon: Target,
    name: "Google Ads Maroc",
    href: "/agence-google-ads-maroc",
  },
  {
    icon: CheckCircle,
    name: "Design graphique Rabat",
    href: "/design-graphique-rabat",
  },
  {
    icon: Award,
    name: "Développement SaaS",
    href: "/developpement-saas-maroc",
  },
  {
    icon: Users,
    name: "CRM sur mesure",
    href: "/crm-sur-mesure-maroc",
  },
];

const keyStats = [
  { value: "10+", label: "Années d'expérience" },
  { value: "50+", label: "Projets livrés" },
  { value: "4", label: "Marchés couverts" },
  { value: "98%", label: "Clients satisfaits" },
];

export default function AProposPage() {
  return (
    <>
      <SchemaOrg schema={personSchema} />
      <div className="min-h-screen bg-light">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-dark via-[#0B1220] to-[#111827]">
          <div
            className="absolute -top-40 -right-32 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.45)_0%,transparent_70%)] blur-2xl"
            aria-hidden="true"
          />
          <div className="container-max py-16 md:py-24">
            <Breadcrumb
              items={[
                {
                  name: "À Propos",
                  url: "https://itecweb.net/a-propos",
                },
              ]}
            />
            <div className="grid lg:grid-cols-2 gap-12 items-start mt-8">
              <div>
                <span className="section-label text-white/70 mb-6 inline-flex">
                  <span className="w-6 h-px bg-primary inline-block" aria-hidden="true" />
                  Agence digitale – Rabat, Maroc
                </span>
                <h1 className="text-4xl md:text-5xl font-heading font-black text-white leading-tight mb-6">
                  I TEC WEB :{" "}
                  <span className="text-white">L&apos;Agence Digitale de Rabat</span>
                </h1>
                <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
                  Fondée en 2016 à Rabat par Ezzahraoui Ayoub, I TEC WEB est une
                  agence de transformation digitale 360° dédiée aux entreprises
                  qui veulent croître grâce au numérique. Notre mission :
                  rendre accessible à toutes les PME marocaines la puissance du
                  digital, avec la rigueur et l&apos;exigence des meilleures agences
                  internationales.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-white text-dark font-semibold px-6 py-3 rounded-xl hover:bg-slate-100 transition-all"
                  >
                    Demander un devis gratuit
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/realisations"
                    className="inline-flex items-center gap-2 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/10 transition-all"
                  >
                    Voir nos réalisations
                  </Link>
                </div>
                <div className="mt-8 grid gap-3 text-xs text-white/60 uppercase tracking-[0.3em]">
                  <span>Basés à Rabat</span>
                  <span>Accompagnement international</span>
                  <span>Réponse sous 24h</span>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-6 rounded-3xl bg-white/5 blur-2xl" aria-hidden="true" />
                <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-white/50">
                        Agency Snapshot
                      </p>
                      <p className="text-lg font-heading font-bold text-white">
                        Impact depuis 2016
                      </p>
                    </div>
                    <div className="text-emerald-300 text-sm font-semibold">
                      +50 projets
                    </div>
                  </div>
                  <div className="grid gap-3 text-sm text-white/80 mb-6">
                    {[
                      "Sites web, SaaS, CRM et croissance digitale",
                      "Focus ROI, data et performance continue",
                      "Équipe senior basée à Rabat",
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl overflow-hidden border border-white/10">
                    <Image
                      src="/images/founder.webp"
                      alt="Ezzahraoui Ayoub, fondateur de I TEC WEB"
                      width={560}
                      height={520}
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Founder story */}
        <section className="section-padding bg-white" aria-labelledby="founder-heading">
          <div className="container-max">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="relative">
                <div className="absolute -inset-6 rounded-3xl bg-primary/10 blur-2xl" aria-hidden="true" />
                <div className="relative rounded-3xl border border-slate-200/70 bg-white p-4 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.6)]">
                  <Image
                    src="/images/founder.webp"
                    alt="Portrait de Ezzahraoui Ayoub, fondateur de I TEC WEB"
                    width={560}
                    height={620}
                    className="rounded-2xl w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  {keyStats.map((stat) => (
                    <div key={stat.label} className="card p-4 text-center">
                      <p className="text-2xl font-heading font-black text-primary mb-1">
                        {stat.value}
                      </p>
                      <p className="text-slate-500 text-xs">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <span className="section-label mb-4 block">
                  <span className="w-6 h-px bg-primary inline-block" aria-hidden="true" />
                  Fondateur
                </span>
                <h2 id="founder-heading" className="text-3xl md:text-4xl font-heading font-bold text-dark mb-6">
                  Notre fondateur : Ezzahraoui Ayoub
                </h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Passionné par les technologies web depuis ses études
                  d&apos;ingénieur, Ezzahraoui Ayoub a passé plusieurs années à
                  travailler sur des projets digitaux pour des entreprises
                  marocaines et internationales avant de fonder I TEC WEB en
                  2016. Cette expérience lui a permis de constater un fossé
                  important entre les grandes entreprises — qui bénéficient de
                  ressources digitales complètes — et les PME et startups qui
                  peinent à accéder à une expertise de qualité.
                </p>
                <p className="text-slate-600 leading-relaxed mb-4">
                  C&apos;est de ce constat qu&apos;est née I TEC WEB :{" "}
                  <strong className="text-dark">
                    démocratiser la transformation digitale
                  </strong>{" "}
                  pour les entreprises marocaines de toutes tailles. Avec une
                  approche pragmatique — toujours centrée sur le ROI et les
                  résultats mesurables — Ayoub a construit une agence qui traite
                  chaque client comme un partenaire, pas comme une transaction.
                </p>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Aujourd&apos;hui, forte de plus de 10 ans d&apos;expérience et de 50+
                  projets livrés avec succès, I TEC WEB accompagne des
                  entreprises au Maroc, en France, en Belgique et aux
                  États-Unis. L&apos;agence s&apos;est spécialisée dans les projets à
                  fort impact : SaaS, CRM sur mesure, SEO avancé et campagnes
                  d&apos;acquisition à ROI élevé.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Sa vision pour I TEC WEB : devenir la référence des agences
                  digitales marocaines, reconnue autant pour la qualité de ses
                  livrables que pour la transparence de ses relations client.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <a
                    href="https://web.facebook.com/itecwebs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    aria-label="Facebook de I TEC WEB"
                  >
                    <Facebook className="w-4 h-4" aria-hidden="true" />
                    Facebook
                  </a>
                  <a
                    href="https://www.instagram.com/itecwebs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    aria-label="Instagram de I TEC WEB"
                  >
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                    Instagram
                  </a>
                  <Link href="/contact" className="btn-primary">
                    Contacter l&apos;agence
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="section-padding bg-surface">
          <div className="container-max">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-dark via-[#0B1220] to-[#111827] p-8 md:p-12 text-white border border-white/10">
              <div
                className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.4)_0%,transparent_70%)]"
                aria-hidden="true"
              />
              <span className="section-label text-white/70 mb-6 inline-flex">
                <span className="w-6 h-px bg-primary inline-block" aria-hidden="true" />
                Notre mission
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                Démocratiser la transformation digitale au Maroc
              </h2>
              <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-3xl">
                Démocratiser la transformation digitale pour les entreprises
                marocaines de toutes tailles, en leur offrant un accès à une
                expertise de classe mondiale à des tarifs adaptés au marché
                local.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  "Rendre le digital accessible aux PME marocaines",
                  "Livrer des projets qui génèrent un ROI mesurable",
                  "Être un partenaire long terme, pas un prestataire ponctuel",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 bg-white/10 rounded-2xl p-4"
                  >
                    <CheckCircle
                      className="w-5 h-5 text-white mt-0.5 flex-shrink-0"
                      aria-hidden="true"
                    />
                    <p className="text-white/90 text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-white">
          <div className="container-max">
            <span className="section-label mb-4 block">
              <span className="w-6 h-px bg-primary inline-block" aria-hidden="true" />
              Nos valeurs
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-8">
              Les principes qui guident nos décisions
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {values.map((value) => (
                <div key={value.title} className="card">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <value.icon className="w-6 h-6 text-primary" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-dark text-lg mb-2">
                        {value.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="section-padding bg-surface">
          <div className="container-max">
            <span className="section-label mb-4 block">
              <span className="w-6 h-px bg-primary inline-block" aria-hidden="true" />
              Notre histoire
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-8">
              Les étapes clés de notre évolution
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {timeline.map((event) => (
                <div key={event.year} className="card">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] bg-primary/10 text-primary px-3 py-1 rounded-full">
                      {event.year}
                    </span>
                    <h3 className="font-heading font-bold text-dark">
                      {event.title}
                    </h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {event.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team section */}
        <section className="section-padding bg-white">
          <div className="container-max">
            <span className="section-label mb-4 block">
              <span className="w-6 h-px bg-primary inline-block" aria-hidden="true" />
              Notre équipe
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-6">
              Une équipe pluridisciplinaire à Rabat
            </h2>
            <p className="text-slate-600 text-lg mb-8 max-w-3xl">
              I TEC WEB s&apos;appuie sur une équipe pluridisciplinaire de
              développeurs, designers, experts SEO et spécialistes marketing
              basés à Rabat. Chaque membre est sélectionné pour sa maîtrise
              technique, son sens du service client et son engagement pour
              l&apos;excellence.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  role: "Développeurs Full Stack",
                  desc: "Next.js, React, Node.js, Python. Spécialisés dans les applications performantes et scalables.",
                  icon: "💻",
                },
                {
                  role: "Designers UI/UX & Graphistes",
                  desc: "Figma, Adobe Creative Suite, motion design. Créateurs d'identités visuelles mémorables.",
                  icon: "🎨",
                },
                {
                  role: "Experts SEO & Marketing",
                  desc: "Google Ads, SEO technique, content marketing. Spécialistes de la croissance digitale.",
                  icon: "📈",
                },
              ].map((member) => (
                <div key={member.role} className="card text-center">
                  <div className="text-4xl mb-4">{member.icon}</div>
                  <h3 className="font-heading font-bold text-dark mb-2">
                    {member.role}
                  </h3>
                  <p className="text-slate-500 text-sm">{member.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact info */}
        <section className="section-padding bg-surface">
          <div className="container-max">
            <span className="section-label mb-4 block">
              <span className="w-6 h-px bg-primary inline-block" aria-hidden="true" />
              Nous contacter
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-8">
              Parlons de votre projet
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="font-heading font-bold text-dark text-lg mb-4">
                  Informations de contact
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-dark text-sm">Adresse</p>
                      <p className="text-slate-600 text-sm">
                        32, Rue Ibn Abdoune
                        <br />
                        Quartier Les Orangers
                        <br />
                        10000 Rabat, Maroc
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-dark text-sm">
                        Téléphone / WhatsApp
                      </p>
                      <a href="tel:+212660454557" className="text-primary hover:underline text-sm font-medium">
                        +212 660 454 557
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-dark text-sm">Email</p>
                      <a href="mailto:support@itecweb.net" className="text-primary hover:underline text-sm font-medium">
                        support@itecweb.net
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-primary flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-dark text-sm">Site web</p>
                      <a href="https://itecweb.net" className="text-primary hover:underline text-sm font-medium">
                        itecweb.net
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="font-heading font-bold text-dark text-lg mb-4">
                  Horaires d&apos;ouverture
                </h3>
                <div className="space-y-2 mb-6">
                  {[
                    { day: "Lundi – Vendredi", hours: "09:00 – 18:30" },
                    { day: "Samedi", hours: "10:00 – 14:00" },
                    { day: "Dimanche", hours: "Fermé" },
                  ].map((schedule) => (
                    <div
                      key={schedule.day}
                      className="flex justify-between py-2 border-b border-slate-100/80"
                    >
                      <span className="text-slate-600 text-sm">{schedule.day}</span>
                      <span
                        className={`text-sm font-semibold ${
                          schedule.hours === "Fermé" ? "text-slate-400" : "text-dark"
                        }`}
                      >
                        {schedule.hours}
                      </span>
                    </div>
                  ))}
                </div>
                <Link href="/contact" className="btn-primary w-full justify-center">
                  Demander un devis gratuit
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services overview */}
        <section className="section-padding bg-white">
          <div className="container-max">
            <span className="section-label mb-4 block">
              <span className="w-6 h-px bg-primary inline-block" aria-hidden="true" />
              Nos services
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-6">
              Nos services digitaux à Rabat
            </h2>
            <p className="text-slate-600 text-lg mb-8 max-w-3xl">
              I TEC WEB est une agence digitale 360° : nous couvrons l&apos;ensemble
              des besoins en transformation numérique de votre entreprise.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => (
                <Link key={service.name} href={service.href} className="card group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-5 h-5 text-primary" aria-hidden="true" />
                    </div>
                    <span className="font-semibold text-dark group-hover:text-primary transition-colors text-sm">
                      {service.name}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary ml-auto transition-colors" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why us */}
        <section className="section-padding bg-surface">
          <div className="container-max">
            <span className="section-label mb-4 block">
              <span className="w-6 h-px bg-primary inline-block" aria-hidden="true" />
              Ce qui nous distingue
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-8">
              Une agence orientée ROI et performance
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Approche 100% orientée ROI et résultats mesurables",
                "Technologie de pointe : Next.js, React, TypeScript",
                "Transparence totale sur les prix, délais et résultats",
                "Chef de projet dédié sur chaque mission",
                "Contrats en français clairs et sans surprise",
                "Garantie satisfaction 30 jours après livraison",
                "Expertise Maroc + France + international",
                "Réactivité : réponse sous 4h ouvrées garantie",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 bg-white border border-slate-200/70 rounded-2xl p-4">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span className="text-slate-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-white">
          <div className="container-max">
            <CTASection
              title="Parlons de votre projet"
              subtitle="Rencontrez notre équipe ou échangez en visio depuis où vous êtes. Un devis personnalisé, gratuit et sans engagement vous est remis sous 48h après notre premier échange."
              primaryCTA="Réserver un audit stratégique"
              primaryCTAHref="/contact"
              secondaryCTA="Parler sur WhatsApp"
              secondaryCTAHref="https://wa.me/212660454557?text=Bonjour%20I%20TEC%20WEB%2C%20je%20souhaite%20planifier%20un%20audit%20strat%C3%A9gique."
            />
          </div>
        </section>
      </div>
    </>
  );
}
