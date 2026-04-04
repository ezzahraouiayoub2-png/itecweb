import { defineConfig } from "sanity";
import { deskTool } from "sanity/desk";
import { schema } from "./sanity/schemas";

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
  plugins: [deskTool()],
  schema,
});
