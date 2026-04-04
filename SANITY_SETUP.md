# Sanity CMS Setup (I TEC WEB)

This project is now connected to a CMS-ready architecture using Sanity.

## 1) Create your Sanity project

If you do not already have one:

```bash
npx sanity@latest init
```

During setup, choose:
- **Project name**: I TEC WEB CMS
- **Dataset**: `production`
- **Output path**: any temporary folder (just for project creation)

After creation, keep your **project ID** and **dataset**.

## 2) Configure environment variables

Copy the example file:

```bash
cp .env.example .env.local
```

Fill these values in `.env.local`:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=
```

`SANITY_API_READ_TOKEN` is optional for public/published content.

## 3) Start the website and Studio

```bash
npm run dev
```

Open:
- Website: `http://localhost:3000`
- CMS Studio: `http://localhost:3000/studio`

## 4) First content you should create

Inside Studio, create in this order:
1. **Auteur**
2. **Categorie**
3. **Article**

For each article, complete:
- Title SEO
- Slug
- Meta description / Extrait
- Main image with ALT
- Body content
- Author + Category
- Published date

## 4b) Optional: auto-create first SEO article

If you want to generate the first article automatically:

1. Put a write token in `.env.local`:

```bash
SANITY_API_READ_TOKEN=your_write_token
```

2. Run:

```bash
npm run seed:sanity:first-post
```

This will create:
- Author: Ezzahraoui Ayoub
- Category: SEO & Marketing
- Post: `seo-maroc-180-facteurs-2026`

## 5) SEO best practices in Studio

- Keep title around **50-60 chars**
- Keep meta description around **140-160 chars**
- Use one clear H1
- Add at least one internal link in the article body
- Add meaningful ALT text to every image
- Use FAQ section for high-intent queries

## 6) Deploy on Vercel

In Vercel project settings, add:
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `SANITY_API_READ_TOKEN` (if needed)

Redeploy after adding env vars.

## Notes

- If Sanity env vars are missing, `/studio` shows a setup message instead of crashing.
- Blog pages automatically merge **Sanity posts** with existing local posts.
- If a Sanity post uses the same slug as a local post, the Sanity post takes priority.
