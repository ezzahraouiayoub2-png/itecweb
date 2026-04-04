import groq from "groq";

export const SANITY_POST_CARD_FIELDS = groq`
  _id,
  title,
  h1,
  "slug": slug.current,
  excerpt,
  "author": coalesce(author->name, "I TEC WEB"),
  "category": coalesce(category->title, "SEO & Marketing"),
  tags,
  readingTime,
  featured,
  publishedAt,
  updatedAt,
  mainImage,
  cta,
  seo
`;

export const SANITY_POSTS_QUERY = groq`
  *[_type == "post" && defined(slug.current)] | order(coalesce(publishedAt, _createdAt) desc) {
    ${SANITY_POST_CARD_FIELDS}
  }
`;

export const SANITY_POST_BY_SLUG_QUERY = groq`
  *[_type == "post" && slug.current == $slug][0] {
    ${SANITY_POST_CARD_FIELDS},
    body,
    faq,
    cta
  }
`;

export const SANITY_POST_SLUGS_QUERY = groq`
  *[_type == "post" && defined(slug.current)][]{
    "slug": slug.current
  }
`;
