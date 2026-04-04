import type { DocumentBadgeComponent, DocumentBadgeDescription } from "sanity";
import { getPostSeoAudit } from "./lib/postSeoAudit";

export const seoHealthBadge: DocumentBadgeComponent = ({
  draft,
  published,
}): DocumentBadgeDescription | null => {
  if (!draft && !published) return null;

  const audit = getPostSeoAudit((draft || published) as Record<string, unknown> | undefined);

  return {
    label: `SEO ${audit.score}`,
    title: "Score SEO editoriale et conversion",
    color: audit.score >= 85 ? "success" : audit.score >= 65 ? "warning" : "danger",
  };
};
