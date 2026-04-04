type PortableTextChild = {
  _type?: string;
  marks?: string[];
  text?: string;
};

type PortableTextMarkDef = {
  _key?: string;
  _type?: string;
  href?: string;
};

type PortableTextBlock = {
  _type?: string;
  style?: string;
  listItem?: string;
  children?: PortableTextChild[];
  markDefs?: PortableTextMarkDef[];
  alt?: string;
};

type FaqItem = {
  question?: string;
  answer?: string;
};

type CtaField = {
  title?: string;
  text?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export type PostSeoAuditInput = {
  title?: string;
  excerpt?: string;
  slug?: { current?: string } | string;
  h1?: string;
  mainImage?: { alt?: string };
  body?: PortableTextBlock[];
  faq?: FaqItem[];
  cta?: CtaField;
  author?: unknown;
  category?: unknown;
  readingTime?: number;
};

export type PostSeoAuditCheck = {
  id: string;
  label: string;
  note: string;
  ok: boolean;
};

type AuditTone = {
  label: string;
  color: string;
};

export type PostSeoAuditResult = {
  score: number;
  tone: AuditTone;
  checks: PostSeoAuditCheck[];
  metrics: {
    words: number;
    headings: number;
    listBlocks: number;
    internalLinks: number;
    images: number;
    faqCount: number;
  };
};

function getString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function getSlugValue(slug: PostSeoAuditInput["slug"]) {
  if (typeof slug === "string") return slug.trim();
  return getString(slug?.current);
}

function getBodyBlocks(body: PostSeoAuditInput["body"]) {
  return Array.isArray(body) ? body : [];
}

function getFaqItems(faq: PostSeoAuditInput["faq"]) {
  return Array.isArray(faq) ? faq : [];
}

function getBodyText(body: PortableTextBlock[]) {
  return body
    .filter((item) => item?._type === "block")
    .flatMap((item) => item.children || [])
    .map((child) => getString(child.text))
    .join(" ")
    .trim();
}

function countWords(text: string) {
  if (!text) return 0;
  return text.split(/\s+/).filter(Boolean).length;
}

function countHeadings(body: PortableTextBlock[]) {
  return body.filter(
    (item) => item?._type === "block" && (item.style === "h2" || item.style === "h3"),
  ).length;
}

function countListBlocks(body: PortableTextBlock[]) {
  return body.filter(
    (item) =>
      item?._type === "block" && (item.listItem === "bullet" || item.listItem === "number"),
  ).length;
}

function countImages(body: PortableTextBlock[]) {
  return body.filter((item) => item?._type === "image").length;
}

function countImagesWithAlt(body: PortableTextBlock[]) {
  return body.filter((item) => item?._type === "image" && getString(item.alt).length >= 8).length;
}

function countInternalLinks(body: PortableTextBlock[]) {
  return body.reduce((total, block) => {
    if (block?._type !== "block" || !Array.isArray(block.children) || !Array.isArray(block.markDefs)) {
      return total;
    }

    const linkedKeys = new Set(
      block.children
        .flatMap((child) => child.marks || [])
        .filter(Boolean),
    );

    const internalDefs = block.markDefs.filter((markDef) => {
      if (!markDef?._key || !linkedKeys.has(markDef._key)) return false;
      const href = getString(markDef.href);
      return href.startsWith("/") || href.includes("itecweb.net");
    });

    return total + internalDefs.length;
  }, 0);
}

function getTone(score: number): AuditTone {
  if (score >= 85) return { label: "Excellent", color: "text-emerald-600" };
  if (score >= 65) return { label: "Bon", color: "text-amber-600" };
  return { label: "A renforcer", color: "text-rose-600" };
}

export function getPostSeoAudit(doc: PostSeoAuditInput | null | undefined): PostSeoAuditResult {
  const safeDoc = doc || {};
  const title = getString(safeDoc.title);
  const excerpt = getString(safeDoc.excerpt);
  const slug = getSlugValue(safeDoc.slug);
  const h1 = getString(safeDoc.h1);
  const mainImageAlt = getString(safeDoc.mainImage?.alt);
  const body = getBodyBlocks(safeDoc.body);
  const faq = getFaqItems(safeDoc.faq);
  const bodyText = getBodyText(body);
  const wordCount = countWords(bodyText);
  const headingCount = countHeadings(body);
  const listBlockCount = countListBlocks(body);
  const internalLinkCount = countInternalLinks(body);
  const imageCount = countImages(body);
  const imagesWithAltCount = countImagesWithAlt(body);
  const faqCompleteCount = faq.filter(
    (item) => getString(item.question).length >= 8 && getString(item.answer).length >= 20,
  ).length;
  const cta = safeDoc.cta || {};
  const ctaReady =
    getString(cta.title).length >= 8 &&
    getString(cta.text).length >= 20 &&
    getString(cta.primaryLabel).length >= 2 &&
    getString(cta.primaryHref).length >= 1;

  const checks: PostSeoAuditCheck[] = [
    {
      id: "title-filled",
      label: "Title SEO renseigne",
      ok: title.length > 0,
      note: "Le titre doit annoncer une promesse claire, pas seulement un mot-cle.",
    },
    {
      id: "title-length",
      label: "Title SEO dans la bonne longueur",
      ok: title.length >= 20 && title.length <= 60,
      note: "Visez 20 a 60 caracteres pour garder un snippet net et competitif.",
    },
    {
      id: "excerpt-length",
      label: "Meta description exploitable",
      ok: excerpt.length >= 110 && excerpt.length <= 170,
      note: "L'extrait doit donner envie de cliquer tout en restant concis.",
    },
    {
      id: "slug",
      label: "Slug defini",
      ok: slug.length > 0,
      note: "Le slug active l'URL finale et facilite le partage du contenu.",
    },
    {
      id: "hero-image",
      label: "Image hero avec alt",
      ok: mainImageAlt.length >= 8,
      note: "Le visuel principal doit etre descriptif, utile pour le SEO et l'accessibilite.",
    },
    {
      id: "author-category",
      label: "Auteur et categorie relies",
      ok: Boolean(safeDoc.author) && Boolean(safeDoc.category),
      note: "Un article premium doit etre rattache a un auteur et a une famille editoriale claire.",
    },
    {
      id: "body-depth",
      label: "Corps d'article assez riche",
      ok: wordCount >= 600,
      note: "Sous 600 mots, il est rare de couvrir le sujet avec assez de profondeur business.",
    },
    {
      id: "headings",
      label: "Structure H2/H3 presente",
      ok: headingCount >= 3,
      note: "Au moins trois sous-titres pour rythmer la lecture et clarifier le raisonnement.",
    },
    {
      id: "lists",
      label: "Listes ou etapes visibles",
      ok: listBlockCount >= 1,
      note: "Les listes rendent l'article plus scannable et plus facilement exploitable par les IA.",
    },
    {
      id: "internal-links",
      label: "Liens internes vers le site",
      ok: internalLinkCount >= 2,
      note: "Ajoutez des ponts vers vos services, realisations ou autres contenus strategiques.",
    },
    {
      id: "inline-images",
      label: "Images secondaires correctement balisees",
      ok: imageCount === 0 || imagesWithAltCount === imageCount,
      note: "Chaque image ajoutee dans le corps doit avoir un alt propre et utile.",
    },
    {
      id: "faq",
      label: "FAQ exploitable",
      ok: faq.length === 0 || faqCompleteCount >= 2,
      note: "Si vous ajoutez une FAQ, elle doit couvrir au moins deux vraies objections.",
    },
    {
      id: "cta",
      label: "CTA final pret a convertir",
      ok: ctaReady,
      note: "Le bloc final doit orienter le lecteur vers un prochain pas clair.",
    },
    {
      id: "reading-time",
      label: "Temps de lecture renseigne",
      ok: typeof safeDoc.readingTime === "number" && safeDoc.readingTime > 0,
      note: "Le temps de lecture aide a cadrer l'effort demande au lecteur.",
    },
    {
      id: "h1",
      label: "Angle editorial defini",
      ok: h1.length > 0 || title.length > 0,
      note: "Le H1 peut differer du title, mais l'angle doit rester net des la premiere ligne.",
    },
  ];

  const score = Math.round((checks.filter((item) => item.ok).length / checks.length) * 100);

  return {
    score,
    tone: getTone(score),
    checks,
    metrics: {
      words: wordCount,
      headings: headingCount,
      listBlocks: listBlockCount,
      internalLinks: internalLinkCount,
      images: imageCount,
      faqCount: faqCompleteCount,
    },
  };
}
