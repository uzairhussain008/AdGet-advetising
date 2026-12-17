import fs from 'node:fs/promises';
import path from 'node:path';

const CATEGORY_DEFINITIONS = [
  {
    slug: 'social-media',
    label: 'Social media',
    aliases: ['socialmedia', 'socialmediadesign', 'socialmediadesigns'],
  },
  {
    slug: 'reels-video',
    label: 'Reels & video',
    aliases: ['reelsvideo', 'reelsandvideo', 'reels', 'video'],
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
    aliases: ['printmedia', 'printmediadesign', 'printmediadesigns', 'printdesign'],
  },
  {
    slug: 'tshirt-design',
    label: 'Custom T-Shirt Designs',
    aliases: [
      'tshirt',
      'tshirtdesign',
      'tshirtdesigns',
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
    aliases: ['website', 'websites', 'webdesign'],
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
  for (const alias of def.aliases) {
    FOLDER_ALIAS_TO_SLUG.set(alias, def.slug);
  }
}

const IMAGE_EXT_REGEX = /\.(webp|jpe?g|png)$/i;

const naturalCompare = (a, b) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });

const humanizeFolderName = (folderName) =>
  folderName
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

const isValidDirectory = async (dirPath) => {
  try {
    const stat = await fs.stat(dirPath);
    return stat.isDirectory();
  } catch {
    return false;
  }
};

const isValidFile = async (filePath) => {
  try {
    const stat = await fs.stat(filePath);
    return stat.isFile();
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

const listSortedImageFiles = async (dirPath) => {
  try {
    const entries = await fs.readdir(dirPath, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile() && IMAGE_EXT_REGEX.test(entry.name))
      .map((entry) => entry.name)
      .sort(naturalCompare);
  } catch {
    return [];
  }
};

const buildManifestSizeMap = async (dirPath) => {
  const manifest = await readOptionalJson(path.join(dirPath, 'manifest.json'));
  const sizeMap = new Map();
  if (!manifest || !Array.isArray(manifest.images)) {
    return sizeMap;
  }

  for (const item of manifest.images) {
    if (
      item &&
      typeof item.file === 'string' &&
      typeof item.w === 'number' &&
      Number.isFinite(item.w) &&
      item.w > 0 &&
      typeof item.h === 'number' &&
      Number.isFinite(item.h) &&
      item.h > 0
    ) {
      sizeMap.set(item.file, { w: item.w, h: item.h });
    }
  }
  return sizeMap;
};

const buildProjectFromFolder = async ({
  id,
  folderPath,
  urlPrefix,
  categoryLabel,
  fallbackTitle,
}) => {
  const imageFiles = await listSortedImageFiles(folderPath);
  if (imageFiles.length === 0) {
    return null;
  }

  const info = (await readOptionalJson(path.join(folderPath, 'info.json'))) ?? {};
  const sizeMap = await buildManifestSizeMap(folderPath);
  const thumbsDir = path.join(folderPath, 'thumbs');
  const hasThumbsDir = await isValidDirectory(thumbsDir);

  const images = [];
  for (const fileName of imageFiles) {
    const src = `${urlPrefix}/${encodeURIComponent(fileName).replace(/%2F/gi, '/')}`;
    let thumb = src;
    if (hasThumbsDir && (await isValidFile(path.join(thumbsDir, fileName)))) {
      thumb = `${urlPrefix}/thumbs/${encodeURIComponent(fileName).replace(/%2F/gi, '/')}`;
    }

    const size = sizeMap.get(fileName);
    if (size) {
      images.push({ src, thumb, w: size.w, h: size.h });
    } else {
      images.push({ src, thumb });
    }
  }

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

  const project = {
    id,
    title,
    category: categoryLabel,
    client,
    description,
    ...(year !== undefined ? { year } : {}),
    ...(featured ? { featured: true } : {}),
    link,
    video,
    tags,
    cover: images[0].thumb,
    images,
  };

  return project;
};

async function buildPortfolio() {
  const rootDir = process.cwd();
  const portfolioRoot = path.resolve(rootDir, 'public', 'images', 'portfolio');
  const outFile = path.resolve(rootDir, 'src', 'data', 'portfolio.generated.json');

  const categories = [];

  if (await isValidDirectory(portfolioRoot)) {
    const rootEntries = await fs.readdir(portfolioRoot, { withFileTypes: true });
    const topFolders = rootEntries
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
      .map((entry) => entry.name)
      .sort(naturalCompare);

    const foldersBySlug = new Map();
    for (const folderName of topFolders) {
      const normalized = normalizeFolderName(folderName);
      const matchedSlug = FOLDER_ALIAS_TO_SLUG.get(normalized);
      if (!matchedSlug) {
        console.warn(
          `[build-portfolio] Skipping unknown portfolio folder: "${folderName}"`
        );
        continue;
      }
      const list = foldersBySlug.get(matchedSlug) ?? [];
      list.push(folderName);
      foldersBySlug.set(matchedSlug, list);
    }

    for (const def of CATEGORY_DEFINITIONS) {
      const matchedFolders = foldersBySlug.get(def.slug);
      if (!matchedFolders || matchedFolders.length === 0) {
        continue;
      }

      const projectsFromSubfolders = [];
      const looseProjects = [];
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

      for (const folderName of matchedFolders) {
        const categoryDir = path.join(portfolioRoot, folderName);
        const encodedCategoryFolder = encodeURIComponent(folderName);
        const entries = await fs.readdir(categoryDir, { withFileTypes: true });
        const subfolders = entries
          .filter(
            (entry) =>
              entry.isDirectory() &&
              entry.name !== 'thumbs' &&
              !entry.name.startsWith('.')
          )
          .map((entry) => entry.name)
          .sort(naturalCompare);

        for (const subfolder of subfolders) {
          const subPath = path.join(categoryDir, subfolder);
          const subUrlPrefix = `/images/portfolio/${encodedCategoryFolder}/${encodeURIComponent(subfolder)}`;
          const project = await buildProjectFromFolder({
            id: makeUniqueId(`${def.slug}--${subfolder}`),
            folderPath: subPath,
            urlPrefix: subUrlPrefix,
            categoryLabel: def.label,
            fallbackTitle: humanizeFolderName(subfolder),
          });
          if (project) {
            projectsFromSubfolders.push(project);
          }
        }

        const categoryUrlPrefix = `/images/portfolio/${encodedCategoryFolder}`;
        const looseProject = await buildProjectFromFolder({
          id: makeUniqueId(
            projectsFromSubfolders.length > 0 ? `${def.slug}--more` : def.slug
          ),
          folderPath: categoryDir,
          urlPrefix: categoryUrlPrefix,
          categoryLabel: def.label,
          fallbackTitle: def.label,
        });
        if (looseProject) {
          looseProjects.push(looseProject);
        }
      }

      let layout;
      let projects = [];

      if (projectsFromSubfolders.length > 0) {
        layout = 'projects';
        projects = [...projectsFromSubfolders, ...looseProjects];
      } else if (looseProjects.length > 0) {
        layout = 'gallery';
        projects = looseProjects;
      } else {
        continue;
      }

      const previewSet = new Set();
      for (const proj of projects) {
        if (previewSet.size >= 4) break;
        if (proj.cover) previewSet.add(proj.cover);
      }
      if (previewSet.size < 4) {
        for (const proj of projects) {
          for (const img of proj.images) {
            if (previewSet.size >= 4) break;
            previewSet.add(img.thumb);
          }
          if (previewSet.size >= 4) break;
        }
      }

      const imageCount = projects.reduce((sum, proj) => sum + proj.images.length, 0);

      categories.push({
        slug: def.slug,
        layout,
        projectCount: projects.length,
        imageCount,
        previews: Array.from(previewSet).slice(0, 4),
        projects,
      });
    }
  }

  const output = { categories };
  await fs.mkdir(path.dirname(outFile), { recursive: true });
  await fs.writeFile(outFile, `${JSON.stringify(output, null, 2)}\n`, 'utf-8');

  const totalProjects = categories.reduce((sum, cat) => sum + cat.projectCount, 0);
  const totalImages = categories.reduce((sum, cat) => sum + cat.imageCount, 0);
  console.log(
    `Portfolio manifest built: ${categories.length} categories, ${totalProjects} projects, ${totalImages} images -> ${path.relative(rootDir, outFile)}`
  );
}

buildPortfolio().catch((err) => {
  console.error('Failed to build portfolio manifest:', err);
  process.exit(1);
});
