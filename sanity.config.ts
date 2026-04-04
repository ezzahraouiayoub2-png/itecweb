import { defineConfig } from "sanity";
import { deskTool } from "sanity/desk";
import { schema } from "./sanity/schemas";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

if (!projectId || !dataset) {
  // Studio route will still render with fallback message until env vars are set.
  // Keep config valid with placeholders for local compilation.
}

export default defineConfig({
  name: "default",
  title: "I TEC WEB CMS",
  projectId: projectId || "missing-project-id",
  dataset: dataset || "production",
  basePath: "/studio",
  plugins: [deskTool()],
  schema,
});
