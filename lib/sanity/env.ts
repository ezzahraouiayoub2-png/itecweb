export const apiVersion = "2024-08-01";

const DEFAULT_SANITY_PROJECT_ID = "86g7d8kz";
const DEFAULT_SANITY_DATASET = "production";

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || DEFAULT_SANITY_PROJECT_ID;
export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || DEFAULT_SANITY_DATASET;
export const studioUrl = "/studio";

export const useCdn = process.env.NODE_ENV === "production";

export const token = process.env.SANITY_API_READ_TOKEN;

export const isSanityConfigured = Boolean(projectId && dataset);
