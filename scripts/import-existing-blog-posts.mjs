import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createClient } from "@sanity/client";
import { parse } from "node-html-parser";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const idx = line.indexOf("=");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvFile(path.join(process.cwd(), ".env.local"));

const fallbackProjectId = "86g7d8kz";
const fallbackDataset = "production";
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || fallbackProjectId;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || fallbackDataset;
const token = process.env.SANITY_API_WRITE_TOKEN || process.env.SANITY_API_READ_TOKEN;
const baseUrl = process.env.BLOG_IMPORT_BASE_URL || "https://itecweb.net";

if (!token) {
  console.error("Missing SANITY_API_WRITE_TOKEN or SANITY_API_READ_TOKEN in .env.local");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  token,
  useCdn: false,
  apiVersion: "2024-08-01",
});

function loadLocalBlogPosts() {
  const filePath = path.join(process.cwd(), "data", "blog-posts.ts");
  const source = fs.readFileSync(filePath, "utf8");
  const transformed = source
    .replace(/export interface[\s\S]*?}\n\n/, "")
    .replace(/export const blogPosts\s*:\s*BlogPost\[\]\s*=\s*/, "module.exports = ");

  const context = {
    module: { exports: [] },
    exports: {},
  };

  vm.runInNewContext(transformed, context, { filename: "blog-posts.ts" });
  return context.module.exports;
}

function slugify(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function keyFactory() {
  let index = 0;
  return (prefix = "k") => `${prefix}${(++index).toString(36)}`;
}

function collapseWhitespace(value) {
  return String(value || "").replace(/\s+/g, " ");
}

function createInlineParser(makeKey) {
  const markDefs = [];

  function walk(node, inheritedMarks = []) {
    if (!node) return [];

    if (node.nodeType === 3) {
      const text = collapseWhitespace(node.rawText || node.text || "");
      if (!text.trim()) return text.includes(" ") ? [{ _key: makeKey("s"), _type: "span", marks: inheritedMarks, text: " " }] : [];
      return [
        {
          _key: makeKey("s"),
          _type: "span",
          marks: inheritedMarks,
          text,
        },
      ];
    }

    if (node.nodeType !== 1) return [];

    const tag = String(node.rawTagName || "").toLowerCase();
    if (tag === "br") {
      return [
        {
          _key: makeKey("s"),
          _type: "span",
          marks: inheritedMarks,
          text: "\n",
        },
      ];
    }

    if (tag === "strong" || tag === "b") {
      return node.childNodes.flatMap((child) => walk(child, [...inheritedMarks, "strong"]));
    }

    if (tag === "em" || tag === "i") {
      return node.childNodes.flatMap((child) => walk(child, [...inheritedMarks, "em"]));
    }

    if (tag === "a") {
      const href = node.getAttribute("href");
      if (!href) return node.childNodes.flatMap((child) => walk(child, inheritedMarks));
      const markKey = makeKey("m");
      markDefs.push({
        _key: markKey,
        _type: "link",
        href,
      });
      return node.childNodes.flatMap((child) => walk(child, [...inheritedMarks, markKey]));
    }

    return node.childNodes.flatMap((child) => walk(child, inheritedMarks));
  }

  return {
    parse(nodes) {
      const spans = nodes.flatMap((node) => walk(node));
      const merged = [];

      for (const span of spans) {
        const previous = merged.at(-1);
        if (
          previous &&
          previous._type === "span" &&
          span._type === "span" &&
          JSON.stringify(previous.marks) === JSON.stringify(span.marks)
        ) {
          previous.text += span.text;
        } else {
          merged.push(span);
        }
      }

      const normalized = merged
        .map((span, index) => {
          const text = index === 0 ? span.text.replace(/^\s+/, "") : span.text;
          return { ...span, text };
        })
        .filter((span) => span.text.length > 0);

      return {
        children: normalized,
        markDefs,
      };
    },
  };
}

function createBlockFromElement(element, style, makeKey, extra = {}) {
  const inlineParser = createInlineParser(makeKey);
  const { children, markDefs } = inlineParser.parse(element.childNodes || []);
  const plainText = children.map((child) => child.text).join("").trim();
  if (!plainText) return null;

  return {
    _key: makeKey("b"),
    _type: "block",
    style,
    markDefs,
    children,
    ...extra,
  };
}

function createPlainBlock(text, style, makeKey, extra = {}) {
  const value = String(text || "").trim();
  if (!value) return null;
  return {
    _key: makeKey("b"),
    _type: "block",
    style,
    markDefs: [],
    children: [
      {
        _key: makeKey("s"),
        _type: "span",
        marks: [],
        text: value,
      },
    ],
    ...extra,
  };
}

function extractRowsFromTable(table, makeKey) {
  const rows = [];
  for (const row of table.querySelectorAll("tr")) {
    const cells = row.querySelectorAll("th,td").map((cell) => cell.text.trim()).filter(Boolean);
    if (cells.length === 0) continue;
    const line = cells.join(" | ");
    const block = createPlainBlock(line, "normal", makeKey);
    if (block) rows.push(block);
  }
  return rows;
}

function extractBlocksFromNode(node, makeKey, blocks = []) {
  if (!node || node.nodeType !== 1) return blocks;
  const tag = String(node.rawTagName || "").toLowerCase();

  if (tag === "p") {
    const className = node.getAttribute("class") || "";
    const block = createBlockFromElement(
      node,
      className.includes("lead") ? "normal" : "normal",
      makeKey,
    );
    if (block) blocks.push(block);
    return blocks;
  }

  if (tag === "h2" || tag === "h3") {
    const block = createBlockFromElement(node, tag, makeKey);
    if (block) blocks.push(block);
    return blocks;
  }

  if (tag === "blockquote") {
    const block = createBlockFromElement(node, "blockquote", makeKey);
    if (block) blocks.push(block);
    return blocks;
  }

  if (tag === "ul" || tag === "ol") {
    const listStyle = tag === "ol" ? "number" : "bullet";
    for (const item of node.querySelectorAll(":scope > li")) {
      const block = createBlockFromElement(item, "normal", makeKey, { listItem: listStyle, level: 1 });
      if (block) blocks.push(block);
    }
    return blocks;
  }

  if (tag === "table") {
    blocks.push(...extractRowsFromTable(node, makeKey));
    return blocks;
  }

  if (tag === "img") {
    return blocks;
  }

  for (const child of node.childNodes || []) {
    if (child.nodeType === 1) extractBlocksFromNode(child, makeKey, blocks);
  }

  return blocks;
}

function blockText(block) {
  if (!block || !Array.isArray(block.children)) return "";
  return block.children.map((child) => child.text || "").join("").trim();
}

function extractFaqFromBlocks(blocks) {
  const body = [];
  const faqs = [];
  let inFaq = false;
  let currentQuestion = "";
  let currentAnswer = [];

  function flushCurrent() {
    if (currentQuestion && currentAnswer.length > 0) {
      faqs.push({
        _key: slugify(currentQuestion).slice(0, 32) || `faq-${faqs.length + 1}`,
        question: currentQuestion,
        answer: currentAnswer.join("\n\n"),
      });
    }
    currentQuestion = "";
    currentAnswer = [];
  }

  for (const block of blocks) {
    const text = blockText(block);
    if (!inFaq && block.style === "h2" && /faq/i.test(text)) {
      inFaq = true;
      continue;
    }

    if (!inFaq) {
      body.push(block);
      continue;
    }

    if (block.style === "h3") {
      flushCurrent();
      currentQuestion = text;
      continue;
    }

    if (currentQuestion && text) {
      currentAnswer.push(text);
    }
  }

  flushCurrent();

  return {
    body,
    faq: faqs,
  };
}

async function fetchArticleHtml(slug) {
  const url = `${baseUrl.replace(/\/$/, "")}/blog/${slug}`;
  const response = await fetch(url, {
    headers: {
      "user-agent": "I-TEC-WEB-Sanity-Importer/1.0",
    },
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} on ${url}`);
  }

  return response.text();
}

function extractProseRoot(html) {
  const root = parse(html);
  const prose = root.querySelector(".prose-content");
  if (!prose) {
    throw new Error("Unable to find .prose-content in article HTML");
  }
  return prose;
}

function buildPortableTextFromHtml(html) {
  const prose = extractProseRoot(html);
  const makeKey = keyFactory();
  const rawBlocks = [];

  for (const child of prose.childNodes || []) {
    if (child.nodeType === 1) extractBlocksFromNode(child, makeKey, rawBlocks);
  }

  const filteredBlocks = rawBlocks.filter((block) => blockText(block));
  return extractFaqFromBlocks(filteredBlocks);
}

function getAuthorDocId(name) {
  return `author-${slugify(name)}`;
}

function getCategoryDocId(title) {
  return `category-${slugify(title)}`;
}

async function ensureAuthor(post) {
  const authorId = getAuthorDocId(post.author);
  await client.createIfNotExists({
    _id: authorId,
    _type: "author",
    name: post.author,
    slug: { _type: "slug", current: slugify(post.author) },
    role: "Auteur & Expert I TEC WEB",
    bio: "Auteur des contenus experts I TEC WEB sur le SEO, la croissance digitale, le web et les systemes d'acquisition.",
  });
  return authorId;
}

async function ensureCategory(categoryTitle) {
  const categoryId = getCategoryDocId(categoryTitle);
  await client.createIfNotExists({
    _id: categoryId,
    _type: "category",
    title: categoryTitle,
    slug: { _type: "slug", current: slugify(categoryTitle) },
  });
  return categoryId;
}

function buildPostDocument(post, body, faq, authorId, categoryId) {
  return {
    _id: `post-${post.slug}`,
    _type: "post",
    title: post.title,
    h1: post.h1,
    slug: { _type: "slug", current: post.slug },
    excerpt: post.excerpt,
    body,
    faq,
    author: { _type: "reference", _ref: authorId },
    category: { _type: "reference", _ref: categoryId },
    tags: post.tags,
    readingTime: post.readingTime,
    featured: Boolean(post.featured),
    publishedAt: new Date(post.publishedAt).toISOString(),
    updatedAt: new Date(post.modifiedAt || post.publishedAt).toISOString(),
    cta: {
      title: "Besoin d'une strategie adaptee a votre marche ?",
      text: "Nous transformons vos contenus SEO en actif business avec une roadmap claire, des priorites nettes et un pilotage oriente ROI.",
      primaryLabel: "Demander un audit",
      primaryHref: "/contact",
      secondaryLabel: "Voir nos realisations",
      secondaryHref: "/realisations",
    },
    seo: {
      metaTitle: `${post.title} | I TEC WEB`,
      metaDescription: post.excerpt,
      canonicalUrl: `https://itecweb.net/blog/${post.slug}`,
      noIndex: false,
    },
  };
}

async function run() {
  const posts = loadLocalBlogPosts();
  console.log(`Importing ${posts.length} existing blog posts from ${baseUrl} ...`);

  let imported = 0;
  const failures = [];

  for (const post of posts) {
    try {
      const [html, authorId, categoryId] = await Promise.all([
        fetchArticleHtml(post.slug),
        ensureAuthor(post),
        ensureCategory(post.category),
      ]);

      const { body, faq } = buildPortableTextFromHtml(html);
      const doc = buildPostDocument(post, body, faq, authorId, categoryId);
      await client.createOrReplace(doc);
      imported += 1;

      console.log(`OK  ${post.slug} -> ${body.length} blocs, ${faq.length} FAQ`);
    } catch (error) {
      failures.push({ slug: post.slug, message: error.message || String(error) });
      console.error(`FAIL ${post.slug}: ${error.message || error}`);
    }
  }

  console.log(`\nImported ${imported}/${posts.length} posts into Sanity.`);

  if (failures.length > 0) {
    console.log("\nFailures:");
    for (const failure of failures) {
      console.log(`- ${failure.slug}: ${failure.message}`);
    }
    process.exitCode = 1;
  }
}

run().catch((error) => {
  console.error("Import failed:", error.message || error);
  process.exit(1);
});
