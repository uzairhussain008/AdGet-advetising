import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

sharp.cache(false);

const LIMIT_INPUT_PIXELS = 400_000_000;
const FULL_MAX_SIDE = 1600;
const MID_MAX_SIDE = 960;
const THUMB_MAX_SIDE = 480;
const FULL_MAX_BYTES = 450 * 1024;
const FULL_QUALITIES = [80, 72, 64];
const MID_QUALITY = 78;
const THUMB_QUALITY = 80;
const WEBP_COMMON_OPTIONS = { smartSubsample: true, effort: 5 };
const DOWNSCALE_SHARPEN_OPTIONS = { sigma: 0.6, m1: 0.8, m2: 2 };
const CONCURRENCY = 3;
const PROGRESS_INTERVAL = 25;

const CATEGORY_DEFINITIONS = [
  {
    slug: 'social-media',
    label: 'Social media',
    aliases: [
      'socialmedia',
      'socialmediadesign',
      'socialmediadesigns',
    ],
  },
  {
    slug: 'reels-video',
    label: 'Reels & video',
    aliases: [
      'reelsvideo',
      'reelsandvideo',
      'reels',
      'video',
    ],
  },
  {
    slug: 'logo-branding',
    label: 'Logo & Branding',
    aliases: [
      'logobranding',
      'logoandbranding',
      'branding',
      'brandidentity',
      'brandidentitysystem',
      'brandidentitysystems',
    ],
  },
  {
    slug: 'print-media',
    label: 'Print Media Designs',
    aliases: [
      'printmedia',
      'printmediadesign',
      'printmediadesigns',
      'printdesign',
    ],
  },
  {
    slug: 'tshirt-design',
    label: 'Custom T-Shirt Designs',
    aliases: [
      'tshirt',
      'tshirtdesign',
      'tshirtdesigns',
      'customtshirt',
      'customtshirtdesign',
      'customtshirtdesigns',
    ],
  },
  {
    slug: 'illustrations',
    label: 'Digital illustrations',
    aliases: [
      'illustration',
      'illustrations',
      'digitalillustration',
      'digitalillustrations',
    ],
  },
  {
    slug: 'websites',
    label: 'Websites',
    aliases: [
      'website',
      'websites',
      'webdesign',
    ],
  },
];

const normalizeFolderName = (folderName) =>
  folderName
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]/g, '');

const FOLDER_ALIAS_TO_SLUG = new Map();
for (const def of CATEGORY_DEFINITIONS) {
  FOLDER_ALIAS_TO_SLUG.set(normalizeFolderName(def.slug), def.slug);
  FOLDER_ALIAS_TO_SLUG.set(normalizeFolderName(def.label), def.slug);
  for (const alias of def.aliases) {
    FOLDER_ALIAS_TO_SLUG.set(normalizeFolderName(alias), def.slug);
  }
}

const SUPPORTED_EXT_REGEX = /\.(jpe?g|png|webp|avif|tiff?|heic)$/i;
const GIF_EXT_REGEX = /\.gif$/i;
const SYSTEM_FILE_NAMES = new Set([
  'thumbs.db',
  'desktop.ini',
  'ehthumbs.db',
  'icon\r',
  '__macosx',
  '.ds_store',
]);

const isHiddenOrSystem = (name) => {
  if (!name || name.startsWith('.')) return true;
  if (SYSTEM_FILE_NAMES.has(name.toLowerCase())) return true;
  return false;
};

const naturalCompare = (a, b) =>
  a.localeCompare(b, 'en', { numeric: true, sensitivity: 'base' }) ||
  (a < b ? -1 : a > b ? 1 : 0);

const titleFromFolderName = (folderName) =>
  folderName
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const toSafeSlug = (input) => {
  const cleaned = input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/['’`]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'item';
};

const createUniqueSlugger = () => {
  const used = new Set();
  return (raw) => {
    const base = toSafeSlug(raw);
    if (!used.has(base)) {
      used.add(base);
      return base;
    }
    let suffix = 2;
    while (used.has(`${base}-${suffix}`)) {
      suffix += 1;
    }
    const candidate = `${base}-${suffix}`;
    used.add(candidate);
    return candidate;
  };
};

const parseArgs = (argv) => {
  const rootDir = process.cwd();
  const opts = {
    source: path.resolve(rootDir, 'portfolio-source'),
    out: path.resolve(rootDir, 'public', 'images', 'portfolio'),
    data: path.resolve(rootDir, 'src', 'data', 'portfolio.generated.json'),
    clean: false,
    ifSource: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--clean') {
      opts.clean = true;
    } else if (arg === '--if-source') {
      opts.ifSource = true;
    } else if (arg === '--source' && i + 1 < argv.length) {
      opts.source = path.resolve(rootDir, argv[++i]);
    } else if (arg.startsWith('--source=')) {
      opts.source = path.resolve(rootDir, arg.slice('--source='.length));
    } else if (arg === '--out' && i + 1 < argv.length) {
      opts.out = path.resolve(rootDir, argv[++i]);
    } else if (arg.startsWith('--out=')) {
      opts.out = path.resolve(rootDir, arg.slice('--out='.length));
    } else if (arg === '--data' && i + 1 < argv.length) {
      opts.data = path.resolve(rootDir, argv[++i]);
    } else if (arg.startsWith('--data=')) {
      opts.data = path.resolve(rootDir, arg.slice('--data='.length));
    } else if (arg === '--help' || arg === '-h') {
      console.log(
        [
          'Usage: node scripts/build-portfolio.mjs [options]',
          '',
          'Options:',
          '  --source <dir>   Source folder (default: portfolio-source)',
          '  --out <dir>      Output images folder (default: public/images/portfolio)',
          '  --data <file>    Output JSON file (default: src/data/portfolio.generated.json)',
          '  --clean          Delete output folders/files no longer present in source',
          '  --if-source      Exit 0 without modifying outputs if source is missing or has no images',
        ].join('\n')
      );
      process.exit(0);
    } else {
      console.warn(`[build-portfolio] Ignoring unknown option: ${arg}`);
    }
  }

  return opts;
};

const isDirectory = async (dirPath) => {
  try {
    const stat = await fs.stat(dirPath);
    return stat.isDirectory();
  } catch {
    return false;
  }
};

const readOptionalJson = async (filePath) => {
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

const writeFileIfChanged = async (filePath, data) => {
  const nextBuf = Buffer.isBuffer(data) ? data : Buffer.from(data, 'utf-8');
  try {
    const existingBuf = await fs.readFile(filePath);
    if (existingBuf.equals(nextBuf)) {
      return false;
    }
  } catch {
    // File does not exist yet
  }
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, nextBuf);
  return true;
};

const getStem = (fileName) => {
  const ext = path.extname(fileName);
  return ext ? fileName.slice(0, -ext.length) : fileName;
};

const isCoverFile = (fileName) => getStem(fileName).toLowerCase() === 'cover';

const listDirectoryEntries = async (dirPath) => {
  try {
    return await fs.readdir(dirPath, { withFileTypes: true });
  } catch {
    return [];
  }
};

const listSourceImageFiles = async (dirPath) => {
  const entries = await listDirectoryEntries(dirPath);
  const images = [];
  const gifs = [];

  for (const entry of entries) {
    if (!entry.isFile() || isHiddenOrSystem(entry.name)) continue;
    if (SUPPORTED_EXT_REGEX.test(entry.name)) {
      images.push(entry.name);
    } else if (GIF_EXT_REGEX.test(entry.name)) {
      gifs.push(entry.name);
    }
  }

  images.sort((a, b) => {
    const aCover = isCoverFile(a);
    const bCover = isCoverFile(b);
    if (aCover !== bCover) return aCover ? -1 : 1;
    return naturalCompare(a, b);
  });
  gifs.sort(naturalCompare);

  return { images, gifs };
};

const sourceHasAnyImages = async (sourceDir) => {
  if (!(await isDirectory(sourceDir))) return false;
  const topEntries = await listDirectoryEntries(sourceDir);
  for (const entry of topEntries) {
    if (!entry.isDirectory() || isHiddenOrSystem(entry.name)) continue;
    const catSlug = FOLDER_ALIAS_TO_SLUG.get(normalizeFolderName(entry.name));
    if (!catSlug) continue;
    const catDir = path.join(sourceDir, entry.name);
    const { images } = await listSourceImageFiles(catDir);
    if (images.length > 0) return true;

    const catEntries = await listDirectoryEntries(catDir);
    for (const sub of catEntries) {
      if (!sub.isDirectory() || isHiddenOrSystem(sub.name)) continue;
      const subImages = await listSourceImageFiles(path.join(catDir, sub.name));
      if (subImages.images.length > 0) return true;
    }
  }
  return false;
};

const computePublicUrlPrefix = (outDir, rootDir) => {
  const publicDir = path.resolve(rootDir, 'public');
  const rel = path.relative(publicDir, outDir);
  if (!rel.startsWith('..') && !path.isAbsolute(rel)) {
    const posix = rel.split(path.sep).filter(Boolean).join('/');
    return posix ? `/${posix}` : '';
  }
  const fallbackRel = path.relative(rootDir, outDir).split(path.sep).filter(Boolean).join('/');
  return fallbackRel ? `/${fallbackRel}` : '';
};

const isAnimatedGifBuffer = async (buffer, filePath) => {
  try {
    const meta = await sharp(buffer, { animated: true, limitInputPixels: LIMIT_INPUT_PIXELS }).metadata();
    return Boolean(meta.pages && meta.pages > 1);
  } catch (err) {
    console.warn(`[build-portfolio] Could not inspect GIF "${filePath}": ${err.message}`);
    return false;
  }
};

const buildResizedWebp = async (sourceBuffer, maxSide, quality, shouldSharpen) => {
  let pipeline = sharp(sourceBuffer, { limitInputPixels: LIMIT_INPUT_PIXELS })
    .rotate()
    .resize({
      width: maxSide,
      height: maxSide,
      fit: 'inside',
      withoutEnlargement: true,
      kernel: sharp.kernel.lanczos3,
    });

  if (shouldSharpen) {
    pipeline = pipeline.sharpen(DOWNSCALE_SHARPEN_OPTIONS);
  }

  return pipeline
    .webp({ quality, ...WEBP_COMMON_OPTIONS })
    .toBuffer({ resolveWithObject: true });
};

const optimizeImageBuffer = async (sourceBuffer) => {
  let fullResult = null;
  let bestUnderLimit = null;

  for (const quality of FULL_QUALITIES) {
    const candidate = await sharp(sourceBuffer, { limitInputPixels: LIMIT_INPUT_PIXELS })
      .rotate()
      .resize({
        width: FULL_MAX_SIDE,
        height: FULL_MAX_SIDE,
        fit: 'inside',
        withoutEnlargement: true,
        kernel: sharp.kernel.lanczos3,
      })
      .webp({ quality, ...WEBP_COMMON_OPTIONS })
      .toBuffer({ resolveWithObject: true });

    fullResult = candidate;
    if (candidate.info.size <= FULL_MAX_BYTES) {
      if (!bestUnderLimit || candidate.info.size < bestUnderLimit.info.size) {
        bestUnderLimit = candidate;
      }
      break;
    }
  }

  const chosenFull = bestUnderLimit ?? fullResult;
  const fullLongSide = Math.max(chosenFull.info.width, chosenFull.info.height);

  let midBuffer;
  if (fullLongSide < MID_MAX_SIDE) {
    midBuffer = chosenFull.data;
  } else {
    const midResult = await buildResizedWebp(
      sourceBuffer,
      MID_MAX_SIDE,
      MID_QUALITY,
      fullLongSide > MID_MAX_SIDE
    );
    midBuffer = midResult.data;
  }

  let thumbBuffer;
  if (fullLongSide < THUMB_MAX_SIDE) {
    thumbBuffer = chosenFull.data;
  } else {
    const thumbResult = await buildResizedWebp(
      sourceBuffer,
      THUMB_MAX_SIDE,
      THUMB_QUALITY,
      fullLongSide > THUMB_MAX_SIDE
    );
    thumbBuffer = thumbResult.data;
  }

  return {
    fullBuffer: chosenFull.data,
    width: chosenFull.info.width,
    height: chosenFull.info.height,
    midBuffer,
    thumbBuffer,
  };
};

const runWithConcurrency = async (items, concurrency, worker) => {
  const results = new Array(items.length);
  let nextIndex = 0;

  const runWorker = async () => {
    while (true) {
      const current = nextIndex;
      nextIndex += 1;
      if (current >= items.length) return;
      results[current] = await worker(items[current], current);
    }
  };

  const workerCount = Math.min(concurrency, items.length);
  const workers = Array.from({ length: workerCount }, () => runWorker());
  await Promise.all(workers);
  return results;
};

const cleanStaleOutputs = async (outDir, expectedFiles) => {
  if (!(await isDirectory(outDir))) return 0;
  let removedCount = 0;

  const walk = async (dirPath) => {
    const entries = await listDirectoryEntries(dirPath);
    for (const entry of entries) {
      const fullPath = path.resolve(dirPath, entry.name);
      if (entry.isDirectory()) {
        await walk(fullPath);
        const remaining = await listDirectoryEntries(fullPath);
        if (remaining.length === 0) {
          await fs.rmdir(fullPath);
          removedCount += 1;
        }
      } else if (entry.isFile()) {
        if (!expectedFiles.has(fullPath)) {
          await fs.unlink(fullPath);
          removedCount += 1;
        }
      }
    }
  };

  await walk(outDir);
  return removedCount;
};

const parseProjectInfo = (rawInfo, fallbackTitle) => {
  const info = rawInfo && typeof rawInfo === 'object' ? rawInfo : {};
  const featured = info.featured === true;
  const infoTitle = typeof info.title === 'string' ? info.title.trim() : '';
  const title = infoTitle || fallbackTitle;
  const client = typeof info.client === 'string' ? info.client.trim() : '';
  const description = typeof info.description === 'string' ? info.description.trim() : '';
  const link = typeof info.link === 'string' ? info.link.trim() : '';
  const video = typeof info.video === 'string' ? info.video.trim() : '';
  const tags = Array.isArray(info.tags)
    ? info.tags.filter((tag) => typeof tag === 'string' && tag.trim().length > 0)
    : [];

  let year;
  if (typeof info.year === 'number' && Number.isFinite(info.year)) {
    year = info.year;
  } else if (typeof info.year === 'string' && info.year.trim().length > 0) {
    const parsed = Number(info.year.trim());
    year = Number.isFinite(parsed) ? parsed : info.year.trim();
  }

  return {
    title,
    client,
    description,
    year,
    featured,
    link,
    video,
    tags,
  };
};

async function buildPortfolio() {
  const rootDir = process.cwd();
  const opts = parseArgs(process.argv.slice(2));

  const sourceExists = await isDirectory(opts.source);
  const hasImages = sourceExists ? await sourceHasAnyImages(opts.source) : false;

  if (opts.ifSource && !hasImages) {
    console.log(
      `[build-portfolio] --if-source: no source images found at "${path.relative(rootDir, opts.source) || opts.source}", leaving outputs untouched.`
    );
    return;
  }

  const publicUrlPrefix = computePublicUrlPrefix(opts.out, rootDir);
  const expectedOutputFiles = new Set();
  const plannedCategories = [];
  const allImageTasks = [];

  if (sourceExists) {
    const rootEntries = await listDirectoryEntries(opts.source);
    const topFolders = rootEntries
      .filter((entry) => entry.isDirectory() && !isHiddenOrSystem(entry.name))
      .map((entry) => entry.name)
      .sort(naturalCompare);

    const foldersBySlug = new Map();
    for (const folderName of topFolders) {
      const normalized = normalizeFolderName(folderName);
      const matchedSlug = FOLDER_ALIAS_TO_SLUG.get(normalized);
      if (!matchedSlug) {
        console.warn(`[build-portfolio] Unknown category folder ignored: "${folderName}"`);
        continue;
      }
      const list = foldersBySlug.get(matchedSlug) ?? [];
      list.push(folderName);
      foldersBySlug.set(matchedSlug, list);
    }

    for (const def of CATEGORY_DEFINITIONS) {
      const matchedFolders = foldersBySlug.get(def.slug);
      if (!matchedFolders || matchedFolders.length === 0) continue;

      const projectSlugger = createUniqueSlugger();
      const looseFileSlugger = createUniqueSlugger();
      const seenProjectIds = new Set();
      const makeUniqueId = (baseId) => {
        if (!seenProjectIds.has(baseId)) {
          seenProjectIds.add(baseId);
          return baseId;
        }
        let suffix = 2;
        while (seenProjectIds.has(`${baseId}-${suffix}`)) {
          suffix += 1;
        }
        const unique = `${baseId}-${suffix}`;
        seenProjectIds.add(unique);
        return unique;
      };

      const projectsFromSubfolders = [];
      const looseProjects = [];

      const planProject = async ({
        id,
        sourceDir,
        outDir,
        urlPrefix,
        fallbackTitle,
        fileSlugger,
      }) => {
        const { images: imageNames, gifs } = await listSourceImageFiles(sourceDir);

        for (const gifName of gifs) {
          const gifPath = path.join(sourceDir, gifName);
          try {
            const gifBuf = await fs.readFile(gifPath);
            if (await isAnimatedGifBuffer(gifBuf, gifPath)) {
              console.warn(`[build-portfolio] Skipping animated GIF: "${path.relative(opts.source, gifPath)}"`);
            } else {
              console.warn(`[build-portfolio] Skipping unsupported GIF: "${path.relative(opts.source, gifPath)}"`);
            }
          } catch (err) {
            console.warn(`[build-portfolio] Skipping unreadable GIF "${path.relative(opts.source, gifPath)}": ${err.message}`);
          }
        }

        if (imageNames.length === 0) {
          return null;
        }

        const rawInfo = await readOptionalJson(path.join(sourceDir, 'info.json'));
        const meta = parseProjectInfo(rawInfo, fallbackTitle);

        // Deduplicate identical images inside a project by SHA-1 of the source file
        const hashToFirst = new Map();
        const duplicateEntries = [];
        const uniqueSources = [];

        for (const fileName of imageNames) {
          const srcPath = path.join(sourceDir, fileName);
          let fileBuf;
          try {
            fileBuf = await fs.readFile(srcPath);
          } catch (err) {
            console.warn(
              `[build-portfolio] Skipping unreadable image "${path.relative(opts.source, srcPath)}": ${err.message}`
            );
            continue;
          }

          const sha1 = crypto.createHash('sha1').update(fileBuf).digest('hex');
          const firstKept = hashToFirst.get(sha1);
          if (firstKept) {
            duplicateEntries.push(`${fileName} (duplicate of ${firstKept})`);
            continue;
          }
          hashToFirst.set(sha1, fileName);
          uniqueSources.push({ fileName, srcPath });
        }

        if (duplicateEntries.length > 0) {
          console.warn(
            `[build-portfolio] Duplicate images in "${def.label} / ${meta.title}": skipped ${duplicateEntries.join(', ')}`
          );
        }

        if (uniqueSources.length === 0) {
          return null;
        }

        const plannedImages = [];
        for (const entry of uniqueSources) {
          const fileSlug = fileSlugger(getStem(entry.fileName));
          const outFileName = `${fileSlug}.webp`;
          const fullOutPath = path.resolve(outDir, outFileName);
          const midOutPath = path.resolve(outDir, '_m', outFileName);
          const thumbOutPath = path.resolve(outDir, '_t', outFileName);
          const srcUrl = `${urlPrefix}/${outFileName}`;
          const midUrl = `${urlPrefix}/_m/${outFileName}`;
          const thumbUrl = `${urlPrefix}/_t/${outFileName}`;

          const imageSlot = {
            src: srcUrl,
            mid: midUrl,
            thumb: thumbUrl,
            w: 0,
            h: 0,
            alt: '',
            _ok: false,
          };
          plannedImages.push(imageSlot);

          allImageTasks.push({
            srcPath: entry.srcPath,
            relSource: path.relative(opts.source, entry.srcPath),
            fullOutPath,
            midOutPath,
            thumbOutPath,
            slot: imageSlot,
          });
        }

        return {
          id,
          ...meta,
          categoryLabel: def.label,
          plannedImages,
        };
      };

      for (const folderName of matchedFolders) {
        const categorySourceDir = path.join(opts.source, folderName);
        const catEntries = await listDirectoryEntries(categorySourceDir);
        const subfolders = catEntries
          .filter((entry) => entry.isDirectory() && !isHiddenOrSystem(entry.name))
          .map((entry) => entry.name)
          .sort(naturalCompare);

        for (const subfolder of subfolders) {
          const subPath = path.join(categorySourceDir, subfolder);
          const { images: subImages } = await listSourceImageFiles(subPath);
          if (subImages.length === 0) {
            // Still check for GIFs to warn if any exist
            const { gifs: subGifs } = await listSourceImageFiles(subPath);
            for (const gifName of subGifs) {
              const gifPath = path.join(subPath, gifName);
              try {
                const gifBuf = await fs.readFile(gifPath);
                if (await isAnimatedGifBuffer(gifBuf, gifPath)) {
                  console.warn(`[build-portfolio] Skipping animated GIF: "${path.relative(opts.source, gifPath)}"`);
                }
              } catch {
                // ignore unreadable gif in empty folder
              }
            }
            continue;
          }

          const projSlug = projectSlugger(subfolder);
          const projOutDir = path.resolve(opts.out, def.slug, projSlug);
          const projUrlPrefix = `${publicUrlPrefix}/${def.slug}/${projSlug}`;
          const fileSlugger = createUniqueSlugger();

          const planned = await planProject({
            id: makeUniqueId(`${def.slug}--${projSlug}`),
            sourceDir: subPath,
            outDir: projOutDir,
            urlPrefix: projUrlPrefix,
            fallbackTitle: titleFromFolderName(subfolder),
            fileSlugger,
          });
          if (planned) {
            projectsFromSubfolders.push(planned);
          }
        }

        const catOutDir = path.resolve(opts.out, def.slug);
        const catUrlPrefix = `${publicUrlPrefix}/${def.slug}`;
        const plannedLoose = await planProject({
          id: makeUniqueId(
            projectsFromSubfolders.length > 0 ? `${def.slug}--more` : def.slug
          ),
          sourceDir: categorySourceDir,
          outDir: catOutDir,
          urlPrefix: catUrlPrefix,
          fallbackTitle: def.label,
          fileSlugger: looseFileSlugger,
        });
        if (plannedLoose) {
          looseProjects.push(plannedLoose);
        }
      }

      if (projectsFromSubfolders.length === 0 && looseProjects.length === 0) {
        continue;
      }

      const layout = projectsFromSubfolders.length > 0 ? 'projects' : 'gallery';
      const projects =
        layout === 'projects'
          ? [...projectsFromSubfolders, ...looseProjects]
          : looseProjects;

      plannedCategories.push({
        slug: def.slug,
        layout,
        projects,
      });
    }
  }

  let processedCount = 0;
  let skippedCount = 0;
  const totalTasks = allImageTasks.length;

  await runWithConcurrency(allImageTasks, CONCURRENCY, async (task) => {
    try {
      const sourceBuffer = await fs.readFile(task.srcPath);
      const result = await optimizeImageBuffer(sourceBuffer);

      await writeFileIfChanged(task.fullOutPath, result.fullBuffer);
      await writeFileIfChanged(task.midOutPath, result.midBuffer);
      await writeFileIfChanged(task.thumbOutPath, result.thumbBuffer);

      expectedOutputFiles.add(task.fullOutPath);
      expectedOutputFiles.add(task.midOutPath);
      expectedOutputFiles.add(task.thumbOutPath);

      task.slot.w = result.width;
      task.slot.h = result.height;
      task.slot._ok = true;
    } catch (err) {
      skippedCount += 1;
      console.warn(
        `[build-portfolio] Skipping image "${task.relSource}" due to error: ${err.message}`
      );
    } finally {
      processedCount += 1;
      if (processedCount % PROGRESS_INTERVAL === 0 || processedCount === totalTasks) {
        console.log(`[build-portfolio] Processed ${processedCount}/${totalTasks} images`);
      }
    }
  });

  const categories = [];
  for (const cat of plannedCategories) {
    const builtProjects = [];
    for (const proj of cat.projects) {
      const validImages = proj.plannedImages
        .filter((img) => img._ok)
        .map((img, idx) => ({
          src: img.src,
          mid: img.mid,
          thumb: img.thumb,
          w: img.w,
          h: img.h,
          alt: `${proj.title} design ${idx + 1}`,
        }));

      if (validImages.length === 0) continue;

      builtProjects.push({
        id: proj.id,
        title: proj.title,
        category: proj.categoryLabel,
        client: proj.client,
        description: proj.description,
        ...(proj.year !== undefined ? { year: proj.year } : {}),
        ...(proj.featured ? { featured: true } : {}),
        link: proj.link,
        video: proj.video,
        tags: proj.tags,
        cover: validImages[0].thumb,
        images: validImages,
      });
    }

    if (builtProjects.length === 0) continue;

    const isPreferredPreviewRatio = (img) =>
      img.w > 0 && img.h > 0 && img.w / img.h >= 0.7 && img.w / img.h <= 1.0;

    const previewSet = new Set();
    for (const proj of builtProjects) {
      if (previewSet.size >= 4) break;
      const match = proj.images.find(isPreferredPreviewRatio);
      if (match?.mid) previewSet.add(match.mid);
    }
    if (previewSet.size < 4) {
      for (const proj of builtProjects) {
        for (const img of proj.images) {
          if (previewSet.size >= 4) break;
          if (isPreferredPreviewRatio(img) && img.mid) {
            previewSet.add(img.mid);
          }
        }
        if (previewSet.size >= 4) break;
      }
    }
    if (previewSet.size < 4) {
      for (const proj of builtProjects) {
        if (previewSet.size >= 4) break;
        const firstMid = proj.images[0]?.mid;
        if (firstMid) previewSet.add(firstMid);
      }
    }
    if (previewSet.size < 4) {
      for (const proj of builtProjects) {
        for (const img of proj.images) {
          if (previewSet.size >= 4) break;
          previewSet.add(img.mid);
        }
        if (previewSet.size >= 4) break;
      }
    }

    const imageCount = builtProjects.reduce((sum, proj) => sum + proj.images.length, 0);

    categories.push({
      slug: cat.slug,
      layout: cat.layout,
      projectCount: builtProjects.length,
      imageCount,
      previews: Array.from(previewSet).slice(0, 4),
      projects: builtProjects,
    });
  }

  if (opts.clean) {
    const removed = await cleanStaleOutputs(opts.out, expectedOutputFiles);
    if (removed > 0) {
      console.log(`[build-portfolio] Cleaned ${removed} stale output entries from "${path.relative(rootDir, opts.out) || opts.out}"`);
    }
  }

  const outputJson = `${JSON.stringify({ categories }, null, 2)}\n`;
  await writeFileIfChanged(opts.data, outputJson);

  const totalProjects = categories.reduce((sum, cat) => sum + cat.projectCount, 0);
  const totalImages = categories.reduce((sum, cat) => sum + cat.imageCount, 0);
  console.log(
    `[build-portfolio] Done: ${categories.length} categories, ${totalProjects} projects, ${totalImages} images (${skippedCount} skipped) -> ${path.relative(rootDir, opts.data) || opts.data}`
  );
}

buildPortfolio().catch((err) => {
  console.error('[build-portfolio] Failed:', err);
  process.exit(1);
});
