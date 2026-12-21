import { routes, type Lang } from './site';

export const categories = [
  {
    slug: 'bioinformatics',
    label: { zh: '生信工具', en: 'Bioinformatics tools' },
  },
  {
    slug: 'protein-structures',
    label: { zh: '蛋白结构与分子模拟', en: 'Protein structures & modeling' },
  },
  {
    slug: 'r-data-visualization',
    label: { zh: 'R 与数据可视化', en: 'R & data visualization' },
  },
  {
    slug: 'linux-environments',
    label: { zh: 'Linux 与开发环境', en: 'Linux & environments' },
  },
  {
    slug: 'productivity-writing',
    label: { zh: '效率工具与写作', en: 'Productivity & writing' },
  },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];

export function getCategory(slug: string | undefined) {
  return categories.find((category) => category.slug === slug);
}

export function getCategoryHref(lang: Lang, slug: CategorySlug): string {
  return `${routes[lang].blog}topic/${slug}/`;
}
