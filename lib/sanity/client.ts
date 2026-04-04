import { createClient, type QueryParams } from "next-sanity";
import {
  apiVersion,
  dataset,
  isSanityConfigured,
  projectId,
  token,
  useCdn,
} from "./env";

export const sanityClient = isSanityConfigured
  ? createClient({
      apiVersion,
      dataset,
      projectId,
      token,
      useCdn,
      perspective: "published",
    })
  : null;

export async function sanityFetch<T>(
  query: string,
  params: QueryParams = {},
): Promise<T | null> {
  if (!sanityClient) return null;

  try {
    return await sanityClient.fetch<T>(query, params, {
      next: { revalidate: 120 },
    });
  } catch {
    return null;
  }
}
