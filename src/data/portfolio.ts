import rawPortfolioSummary from './portfolio.summary.json';

export type PortfolioCategory =
  | 'Social media'
  | 'Reels & video'
  | 'Logo & Branding'
  | 'Print Media Designs'
  | 'Custom T-Shirt Designs'
  | 'Digital illustrations'
  | 'Websites';

export type PortfolioCategorySlug =
  | 'social-media'
  | 'reels-video'
  | 'logo-branding'
  | 'print-media'
  | 'tshirt-design'
  | 'illustrations'
  | 'websites';

export interface PortfolioImage {
  src: string;
  mid?: string;
  thumb: string;
  w?: number;
  h?: number;
  alt?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  client?: string;
  cover: string;
  gallery?: string[];
  images?: PortfolioImage[];
  video?: string;
  description?: string;
  tags?: string[];
  link?: string;
  year?: string;
  featured?: boolean;
}

export interface DisplayPortfolioItem extends PortfolioItem {
  isSample?: boolean;
  sampleGradient?: string;
}

export interface OriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface GeneratedPortfolioProject {
  id: string;
  title: string;
  category: string;
  client?: string;
  description?: string;
  year?: number | string;
  featured?: boolean;
  link?: string;
  video?: string;
  tags?: string[];
  cover: string;
  images: PortfolioImage[];
}

export interface GeneratedPortfolioCategory {
  label?: string;
  slug: string;
  layout: 'projects' | 'gallery';
  projectCount: number;
  imageCount: number;
  previews: string[];
  projects: GeneratedPortfolioProject[];
}

export interface GeneratedPortfolioData {
  categories: GeneratedPortfolioCategory[];
}

export interface PortfolioSummaryPreview {
  mid: string;
  thumb: string;
  w?: number;
  h?: number;
}

export interface PortfolioSummaryCategory {
  label: string;
  slug: string;
  layout: 'projects' | 'gallery';
  projectCount: number;
  imageCount: number;
  previews: PortfolioSummaryPreview[];
}

export interface PortfolioFeaturedSummary {
  id: string;
  title: string;
  category: string;
  client?: string;
  link?: string;
  featured?: boolean;
  mid: string;
  thumb: string;
  src: string;
  w?: number;
  h?: number;
  alt?: string;
}

export interface PortfolioSummaryData {
  categories: PortfolioSummaryCategory[];
  featured: PortfolioFeaturedSummary[];
}

export interface PortfolioCategoryMeta {
  slug: PortfolioCategorySlug;
  label: PortfolioCategory;
  defaultLayout: 'projects' | 'gallery';
  tabKey: string;
  labelKey: string;
  descriptorKey: string;
}

export const portfolioCategoryMetaList: PortfolioCategoryMeta[] = [
  {
    slug: 'social-media',
    label: 'Social media',
    defaultLayout: 'projects',
    tabKey: 'portfolio.categories.social-media',
    labelKey: 'portfolio.categories.social-media',
    descriptorKey: 'portfolio.descriptors.social-media',
  },
  {
    slug: 'reels-video',
    label: 'Reels & video',
    defaultLayout: 'gallery',
    tabKey: 'portfolio.categories.reels-video',
    labelKey: 'portfolio.categories.reels-video',
    descriptorKey: 'portfolio.descriptors.reels-video',
  },
  {
    slug: 'logo-branding',
    label: 'Logo & Branding',
    defaultLayout: 'projects',
    tabKey: 'portfolio.categories.logo-branding',
    labelKey: 'portfolio.categories.logo-branding',
    descriptorKey: 'portfolio.descriptors.logo-branding',
  },
  {
    slug: 'print-media',
    label: 'Print Media Designs',
    defaultLayout: 'gallery',
    tabKey: 'portfolio.categories.print-media',
    labelKey: 'portfolio.categories.print-media',
    descriptorKey: 'portfolio.descriptors.print-media',
  },
  {
    slug: 'tshirt-design',
    label: 'Custom T-Shirt Designs',
    defaultLayout: 'gallery',
    tabKey: 'portfolio.categories.tshirt-design',
    labelKey: 'portfolio.categories.tshirt-design',
    descriptorKey: 'portfolio.descriptors.tshirt-design',
  },
  {
    slug: 'illustrations',
    label: 'Digital illustrations',
    defaultLayout: 'gallery',
    tabKey: 'portfolio.categories.illustrations',
    labelKey: 'portfolio.categories.illustrations',
    descriptorKey: 'portfolio.descriptors.illustrations',
  },
  {
    slug: 'websites',
    label: 'Websites',
    defaultLayout: 'gallery',
    tabKey: 'portfolio.categories.websites',
    labelKey: 'portfolio.categories.websites',
    descriptorKey: 'portfolio.descriptors.websites',
  },
];

export const portfolioCategoryMetaByLabel: Record<PortfolioCategory, PortfolioCategoryMeta> =
  portfolioCategoryMetaList.reduce(
    (acc, meta) => {
      acc[meta.label] = meta;
      return acc;
    },
    {} as Record<PortfolioCategory, PortfolioCategoryMeta>
  );

export const portfolioCategories: PortfolioCategory[] = portfolioCategoryMetaList.map(
  (meta) => meta.label
);

export const portfolioCategoryBySlug: Record<PortfolioCategorySlug, PortfolioCategory> = {
  'social-media': 'Social media',
  'reels-video': 'Reels & video',
  'logo-branding': 'Logo & Branding',
  'print-media': 'Print Media Designs',
  'tshirt-design': 'Custom T-Shirt Designs',
  illustrations: 'Digital illustrations',
  websites: 'Websites',
};

export const portfolioSummary: PortfolioSummaryData =
  rawPortfolioSummary &&
  Array.isArray((rawPortfolioSummary as PortfolioSummaryData).categories)
    ? (rawPortfolioSummary as PortfolioSummaryData)
    : { categories: [], featured: [] };

const summaryMap = new Map<PortfolioCategory, PortfolioSummaryCategory>();
for (const cat of portfolioSummary.categories) {
  const mappedLabel = portfolioCategoryBySlug[cat.slug as PortfolioCategorySlug];
  if (mappedLabel) {
    summaryMap.set(mappedLabel, cat);
  }
}

export const portfolioSummaryByLabel = summaryMap;

export const getProjectPreviewImages = (
  item: Pick<PortfolioItem, 'cover' | 'gallery' | 'images'>
): PortfolioImage[] => {
  if (item.images && item.images.length > 0) {
    return item.images;
  }
  if (item.gallery && item.gallery.length > 0) {
    return item.gallery.map((src) => ({ src, thumb: src }));
  }
  if (item.cover) {
    return [{ src: item.cover, thumb: item.cover }];
  }
  return [];
};

export const buildPortfolioItemsFromData = (
  data: GeneratedPortfolioData
): PortfolioItem[] => {
  const categoryMap = new Map<PortfolioCategory, GeneratedPortfolioCategory>();
  for (const cat of data.categories) {
    const mappedLabel = portfolioCategoryBySlug[cat.slug as PortfolioCategorySlug];
    if (mappedLabel) {
      categoryMap.set(mappedLabel, cat);
    }
  }

  return portfolioCategories.flatMap((categoryLabel) => {
    const generatedCategory = categoryMap.get(categoryLabel);
    if (!generatedCategory || !Array.isArray(generatedCategory.projects)) {
      return [];
    }

    return generatedCategory.projects.map((proj) => {
      const images = Array.isArray(proj.images) ? proj.images : [];
      const cleanYear =
        proj.year !== undefined &&
        proj.year !== null &&
        String(proj.year).trim() !== ''
          ? String(proj.year).trim()
          : undefined;

      return {
        id: proj.id,
        title: proj.title,
        category: categoryLabel,
        client: proj.client?.trim() || undefined,
        cover: proj.cover || images[0]?.thumb || images[0]?.src || '',
        gallery: images.map((img) => img.src),
        images,
        video: proj.video?.trim() || undefined,
        description: proj.description?.trim() || undefined,
        tags:
          Array.isArray(proj.tags) && proj.tags.length > 0 ? proj.tags : undefined,
        link: proj.link?.trim() || undefined,
        year: cleanYear,
        featured: proj.featured === true ? true : undefined,
      };
    });
  });
};

let cachedFullData: GeneratedPortfolioData | null = null;
let inflightFullDataPromise: Promise<GeneratedPortfolioData> | null = null;

export const getCachedFullPortfolioData = (): GeneratedPortfolioData | null =>
  cachedFullData;

export const loadFullPortfolioData = async (): Promise<GeneratedPortfolioData> => {
  if (cachedFullData) {
    return cachedFullData;
  }

  if (inflightFullDataPromise) {
    return inflightFullDataPromise;
  }

  if (typeof window === 'undefined' || typeof fetch === 'undefined') {
    return { categories: [] };
  }

  inflightFullDataPromise = fetch('/portfolio-data/portfolio.json')
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`Failed to fetch portfolio data (${res.status})`);
      }
      const json = (await res.json()) as GeneratedPortfolioData;
      const normalized: GeneratedPortfolioData =
        json && Array.isArray(json.categories) ? json : { categories: [] };
      cachedFullData = normalized;
      return normalized;
    })
    .finally(() => {
      inflightFullDataPromise = null;
    });

  return inflightFullDataPromise;
};

export interface FeaturedPortfolioEntry {
  item: PortfolioItem;
  mid: string;
  thumb: string;
  w?: number;
  h?: number;
}

const getBrandKey = (entry: { client?: string; title?: string; id: string }): string =>
  (entry.client || entry.title || entry.id).trim().toLowerCase();

export const getFeaturedPortfolioItems = (
  maxItems = 5
): FeaturedPortfolioEntry[] => {
  const entries = Array.isArray(portfolioSummary.featured)
    ? portfolioSummary.featured
    : [];
  const selected: FeaturedPortfolioEntry[] = [];
  const seenBrands = new Set<string>();

  for (const entry of entries) {
    if (selected.length >= maxItems) break;
    const brand = getBrandKey(entry);
    if (seenBrands.has(brand)) continue;
    const categoryLabel =
      portfolioCategories.find((c) => c === entry.category) || 'Social media';
    const mid = entry.mid || entry.thumb || entry.src;
    const thumb = entry.thumb || mid || entry.src;
    if (!mid) continue;

    seenBrands.add(brand);
    selected.push({
      item: {
        id: entry.id,
        title: entry.title,
        category: categoryLabel,
        client: entry.client,
        cover: thumb,
        link: entry.link,
        featured: entry.featured,
        images: [
          {
            src: entry.src || mid,
            mid,
            thumb,
            w: entry.w,
            h: entry.h,
            alt: entry.alt,
          },
        ],
      },
      mid,
      thumb,
      w: entry.w,
      h: entry.h,
    });
  }

  return selected;
};
