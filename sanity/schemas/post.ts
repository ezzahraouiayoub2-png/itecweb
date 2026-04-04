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
    { name: "settings", title: "Parametres" },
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
      description: "Si vide, le title sera utilise comme H1.",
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
      validation: (rule) =>
        rule.required().min(80).max(220).warning(`Ideal: <= ${MAX_DESCRIPTION} caracteres.`),
    }),
    defineField({
      name: "mainImage",
      title: "Image principale",
      type: "image",
      options: { hotspot: true },
      group: "content",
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
      validation: (rule) => rule.max(8),
    }),
    defineField({
      name: "readingTime",
      title: "Temps de lecture (minutes)",
      type: "number",
      initialValue: 8,
      group: "settings",
      validation: (rule) => rule.required().integer().min(1).max(60),
    }),
    defineField({
      name: "featured",
      title: "Article en avant",
      type: "boolean",
      initialValue: false,
      group: "settings",
    }),
    defineField({
      name: "publishedAt",
      title: "Date de publication",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      group: "settings",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "updatedAt",
      title: "Date de mise a jour",
      type: "datetime",
      group: "settings",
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
          validation: (rule) => rule.max(80).warning(`Ideal: <= ${MAX_TITLE} caracteres.`),
        }),
        defineField({
          name: "metaDescription",
          title: "Meta description",
          type: "text",
          rows: 3,
          validation: (rule) =>
            rule.max(220).warning(`Ideal: <= ${MAX_DESCRIPTION} caracteres.`),
        }),
        defineField({
          name: "canonicalUrl",
          title: "Canonical URL",
          type: "url",
          validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
        }),
        defineField({
          name: "ogImage",
          title: "Open Graph image",
          type: "image",
          options: { hotspot: true },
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
