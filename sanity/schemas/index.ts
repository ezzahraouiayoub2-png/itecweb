import { type SchemaTypeDefinition } from "sanity";
import { postSchema } from "./post";
import { authorSchema } from "./author";
import { categorySchema } from "./category";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [postSchema, authorSchema, categorySchema],
};
