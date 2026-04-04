import {
  BookOpen,
  FolderKanban,
  PencilLine,
  Tags,
} from "lucide-react";
import type {
  DefaultDocumentNodeResolver,
  StructureResolver,
} from "sanity/structure";
import StudioDashboard from "./components/StudioDashboard";
import PostPreviewPane from "./components/PostPreviewPane";
import PostSeoPane from "./components/PostSeoPane";

export const defaultDocumentNode: DefaultDocumentNodeResolver = (S, { schemaType }) => {
  if (schemaType === "post") {
    return S.document().views([
      S.view.form().title("Contenu"),
      S.view.component(PostPreviewPane).title("Apercu"),
      S.view.component(PostSeoPane).title("Audit SEO"),
    ]);
  }

  return S.document().views([S.view.form()]);
};

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Contenu")
    .items([
      S.listItem()
        .title("Dashboard")
        .icon(FolderKanban)
        .child(S.component(StudioDashboard).id("studio-dashboard").title("Dashboard")),
      S.listItem()
        .title("Articles")
        .icon(PencilLine)
        .child(
          S.documentTypeList("post")
            .title("Articles")
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }])
            .initialValueTemplates([S.initialValueTemplateItem("post-seo-defaults")])
            .child((documentId) =>
              S.document()
                .documentId(documentId)
                .schemaType("post")
                .views([
                  S.view.form().title("Contenu"),
                  S.view.component(PostPreviewPane).title("Apercu"),
                  S.view.component(PostSeoPane).title("Audit SEO"),
                ]),
            ),
        ),
      S.listItem()
        .title("Auteurs")
        .icon(BookOpen)
        .child(S.documentTypeList("author").title("Auteurs")),
      S.listItem()
        .title("Categories")
        .icon(Tags)
        .child(S.documentTypeList("category").title("Categories")),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => !["post", "author", "category"].includes(item.getId() || ""),
      ),
    ]);
