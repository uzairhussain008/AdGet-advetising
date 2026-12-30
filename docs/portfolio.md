# Portfolio Pipeline

Portfolio image optimization runs in a GitHub Action rather than during the site build.

## How it works

1. Upload raw, unoptimized image folders to the `portfolio-raw` branch under `portfolio-source/`.
2. The GitHub Action runs `node scripts/build-portfolio.mjs --clean` against `portfolio-source/`.
3. The script writes three WebP sizes next to each other under `public/images/portfolio/` and updates `src/data/portfolio.summary.json` (lightweight folder previews and featured entries for the initial bundle) alongside `public/portfolio-data/portfolio.json` (full portfolio catalog fetched on demand):
   - **Thumbnail (`_t/`):** 480px long side, quality 80, Lanczos3 resize with sharpening (`sigma: 0.6, m1: 0.8, m2: 2`).
   - **Medium (`_m/`):** 960px long side, quality 78, Lanczos3 resize with sharpening (`sigma: 0.6, m1: 0.8, m2: 2`), used for folder previews (`mid`).
   - **Full:** 1600px long side, quality 80 (retried at 72 then 64 if over 450 KB), Lanczos3 resize without sharpening.
   - Images smaller than a target size copy the full version instead of enlarging. Metadata is stripped and alpha channels are preserved.
4. The optimized images, summary JSON, and full JSON catalog are committed back to the repository.

During normal site builds, `package.json` runs `node scripts/build-portfolio.mjs --if-source`, which exits immediately and leaves committed assets untouched whenever `portfolio-source/` is absent or empty.

## Folder layout

Top-level folders inside `portfolio-source/` match category names (case-insensitive):

- `Social Media design`
- `Logo & Branding`
- `Custom T-Shirt Design`
- `Digital Illustrations`
- `Print Media-Design`
- Also accepted aliases: `social media`, `reels and video`, `logo and branding`, `print media design`, `t-shirt`, `illustrations`, `websites`.

Layout rules:

- **Projects:** subfolders containing images become individual client sets. Loose images in the same category folder become one extra project named after the category.
- **Gallery:** a category folder containing only loose images renders as a single gallery.
- **Cover:** name an image `cover.*` to make it the project cover; otherwise the first image in natural sort order is used.
- **Formats:** `jpg`, `jpeg`, `png`, `webp`, `avif`, `tif`, `tiff`, `heic` (any letter case). Animated GIFs, hidden/system files, and empty folders are skipped.

## CLI options

```bash
node scripts/build-portfolio.mjs [--source <dir>] [--out <dir>] [--data <file>] [--summary <file>] [--clean] [--if-source]
```
