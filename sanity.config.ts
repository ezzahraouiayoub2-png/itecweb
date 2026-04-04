import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schema } from "./sanity/schemas";
import { duplicateAsSeoDraftAction } from "./sanity/documentActions";
import { seoHealthBadge } from "./sanity/documentBadges";
import { defaultDocumentNode, structure } from "./sanity/structure";
import { sanityTemplates } from "./sanity/templates";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const fallbackProjectId = "86g7d8kz";
const fallbackDataset = "production";

export default defineConfig({
  name: "default",
  title: "I TEC WEB CMS",
  projectId: projectId || fallbackProjectId,
  dataset: dataset || fallbackDataset,
  basePath: "/studio",
  plugins: [structureTool({ structure, defaultDocumentNode })],
  schema: {
    ...schema,
    templates: (prev) => [...prev, ...sanityTemplates],
  },
  document: {
    actions: (prev, context) =>
      context.schemaType === "post"
        ? prev.map((action) =>
            action.action === "duplicate" ? duplicateAsSeoDraftAction : action,
          )
        : prev,
    badges: (prev, context) =>
      context.schemaType === "post" ? [...prev, seoHealthBadge] : prev,
    productionUrl: async (prev, context) => {
      const type =
        context.document && "_type" in context.document
          ? String((context.document as { _type?: string })._type || "")
          : "";

      if (type !== "post") return prev;

      const slug =
        context.document && "slug" in context.document
          ? (
              context.document as {
                slug?: { current?: string };
              }
            ).slug?.current
          : undefined;

      if (!slug) return prev;

      return `https://itecweb.net/blog/${slug}`;
    },
  },
});
