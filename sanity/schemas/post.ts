import { defineArrayMember, defineField, defineType } from "sanity";

const MAX_TITLE = 60;
const MAX_DESCRIPTION = 160;

export const postSchema = defineType({
  name: "post",
  title: "Article",
  type: "document",
  groups: [
    { name: "content", title: "Contenu", default: true },
    { name: "seo", title: "SEO" },
    { name: "settings", title: "Publication" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title SEO",
      type: "string",
      group: ["content", "seo"],
      description: "Titre principal et SEO (recommande <= 60 caracteres)",
      validation: (rule) =>
        rule.required().min(20).max(80).warning(`Ideal: <= ${MAX_TITLE} caracteres.`),
    }),
    defineField({
      name: "h1",
      title: "H1 (optionnel)",
      type: "string",
      group: "content",
      description: "Laissez vide pour reutiliser le title SEO.",
      validation: (rule) => rule.max(120),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
      group: ["content", "seo"],
    }),
    defineField({
      name: "excerpt",
      title: "Meta description / Extrait",
      type: "text",
      rows: 3,
      group: ["content", "seo"],
      description: "Resume visible sur le blog et utilise pour la meta description.",
      validation: (rule) =>
        rule.required().min(80).max(220).warning(`Ideal: <= ${MAX_DESCRIPTION} caracteres.`),
    }),
    defineField({
      name: "mainImage",
      title: "Image principale",
      type: "image",
      options: { hotspot: true },
      group: "content",
      description: "Image hero de l'article. Utilisez un visuel clair, credibile et sans watermark.",
      fields: [
        defineField({
          name: "alt",
          title: "Alt SEO",
          type: "string",
          validation: (rule) => rule.required().min(8).max(140),
        }),
      ],
    }),
    defineField({
      name: "body",
      title: "Contenu de l'article",
      type: "array",
      group: "content",
      description: "Structurez le texte avec H2, H3, listes et images utiles. Priorite a la clarte.",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Titre H2", value: "h2" },
            { title: "Titre H3", value: "h3" },
            { title: "Citation", value: "blockquote" },
          ],
          lists: [
            { title: "Puces", value: "bullet" },
            { title: "Numerotee", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Gras", value: "strong" },
              { title: "Italique", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                title: "Lien",
                type: "object",
                fields: [
                  defineField({
                    name: "href",
                    title: "URL",
                    type: "url",
                    validation: (rule) =>
                      rule.required().uri({
                        allowRelative: true,
                        scheme: ["http", "https", "mailto", "tel"],
                      }),
                  }),
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alt",
              type: "string",
              validation: (rule) => rule.required().min(8).max(140),
            }),
            defineField({
              name: "caption",
              title: "Legende",
              type: "string",
              validation: (rule) => rule.max(180),
            }),
          ],
        }),
      ],
      validation: (rule) => rule.required().min(3),
    }),
    defineField({
      name: "faq",
      title: "FAQ (optionnel)",
      type: "array",
      group: "content",
      description: "Questions reelles de vos prospects. Si renseignee, elle pourra nourrir le schema FAQ.",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "question",
              title: "Question",
              type: "string",
              validation: (rule) => rule.required().min(8).max(160),
            }),
            defineField({
              name: "answer",
              title: "Reponse",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required().min(20).max(500),
            }),
          ],
          preview: {
            select: { title: "question", subtitle: "answer" },
          },
        }),
      ],
      validation: (rule) => rule.max(8),
    }),
    defineField({
      name: "cta",
      title: "CTA de fin d'article",
      type: "object",
      group: "content",
      description: "Bloc conversion affiche en bas de l'article. Laissez les valeurs par defaut ou adaptez-les au sujet.",
      fields: [
        defineField({
          name: "title",
          title: "Titre",
          type: "string",
          validation: (rule) => rule.max(120),
        }),
        defineField({
          name: "text",
          title: "Texte",
          type: "text",
          rows: 3,
          validation: (rule) => rule.max(280),
        }),
        defineField({
          name: "primaryLabel",
          title: "Label bouton principal",
          type: "string",
          validation: (rule) => rule.max(40),
        }),
        defineField({
          name: "primaryHref",
          title: "Lien principal",
          type: "string",
          validation: (rule) => rule.max(160),
        }),
        defineField({
          name: "secondaryLabel",
          title: "Label bouton secondaire",
          type: "string",
          validation: (rule) => rule.max(40),
        }),
        defineField({
          name: "secondaryHref",
          title: "Lien secondaire",
          type: "string",
          validation: (rule) => rule.max(160),
        }),
      ],
      initialValue: {
        title: "Besoin d'une strategie adaptee a votre marche ?",
        text: "Nous transformons vos contenus SEO en actif business avec une roadmap claire, des priorites nettes et un pilotage oriente ROI.",
        primaryLabel: "Demander un audit",
        primaryHref: "/contact",
        secondaryLabel: "Voir nos realisations",
        secondaryHref: "/realisations",
      },
    }),
    defineField({
      name: "author",
      title: "Auteur",
      type: "reference",
      to: [{ type: "author" }],
      group: "settings",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Categorie",
      type: "reference",
      to: [{ type: "category" }],
      group: "settings",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      group: "settings",
      description: "3 a 6 tags utiles suffisent. Evitez les doublons et mots-cles trop proches.",
      validation: (rule) => rule.max(8),
    }),
    defineField({
      name: "readingTime",
      title: "Temps de lecture (minutes)",
      type: "number",
      initialValue: 8,
      group: "settings",
      description: "Affiche sur la carte article et dans l'en-tete du post.",
      validation: (rule) => rule.required().integer().min(1).max(60),
    }),
    defineField({
      name: "featured",
      title: "Article en avant",
      type: "boolean",
      initialValue: false,
      group: "settings",
      description: "Affiche l'article dans le bloc principal de la page blog.",
    }),
    defineField({
      name: "publishedAt",
      title: "Date de publication",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      group: "settings",
      description: "Date utilisee pour l'ordre du blog et les schemas article.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "updatedAt",
      title: "Date de mise a jour",
      type: "datetime",
      group: "settings",
      description: "Renseignez cette date si vous actualisez le contenu.",
    }),
    defineField({
      name: "seo",
      title: "SEO avance",
      type: "object",
      group: "seo",
      fields: [
        defineField({
          name: "metaTitle",
          title: "Meta title",
          type: "string",
          description: "Si vide, le title principal sera utilise.",
          validation: (rule) => rule.max(80).warning(`Ideal: <= ${MAX_TITLE} caracteres.`),
        }),
        defineField({
          name: "metaDescription",
          title: "Meta description",
          type: "text",
          rows: 3,
          description: "Si vide, l'extrait principal sera utilise.",
          validation: (rule) =>
            rule.max(220).warning(`Ideal: <= ${MAX_DESCRIPTION} caracteres.`),
        }),
        defineField({
          name: "canonicalUrl",
          title: "Canonical URL",
          type: "url",
          description: "A utiliser uniquement si une URL canonique differente est necessaire.",
          validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
        }),
        defineField({
          name: "ogImage",
          title: "Open Graph image",
          type: "image",
          options: { hotspot: true },
          description: "Image partagee sur les reseaux. Si vide, l'image principale sera reutilisee.",
          fields: [
            defineField({
              name: "alt",
              title: "Alt",
              type: "string",
              validation: (rule) => rule.max(140),
            }),
          ],
        }),
        defineField({
          name: "noIndex",
          title: "Noindex",
          type: "boolean",
          initialValue: false,
          description: "Activez seulement si vous ne voulez pas indexer l'article.",
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category.title",
      media: "mainImage",
      date: "publishedAt",
    },
    prepare({ title, subtitle, media, date }) {
      const dateLabel = date ? new Date(date).toLocaleDateString("fr-MA") : "Sans date";
      return {
        title,
        subtitle: `${subtitle || "Sans categorie"} • ${dateLabel}`,
        media,
      };
    },
  },
});
