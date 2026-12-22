import { getCategoryHref, type CategorySlug } from '../data/categories';
import { routes, type Lang } from '../data/site';

export const POSTS_PER_PAGE = 15;

export type PaginationItem = number | 'ellipsis';

export function getPageCount(total: number): number {
  return Math.max(1, Math.ceil(total / POSTS_PER_PAGE));
}

export function getPagePosts<T>(posts: T[], page: number): T[] {
  const start = (page - 1) * POSTS_PER_PAGE;
  return posts.slice(start, start + POSTS_PER_PAGE);
}

export function getPaginationItems(
  currentPage: number,
  totalPages: number,
): PaginationItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set([1, totalPages, currentPage - 1, currentPage, currentPage + 1]);

  if (currentPage <= 3) {
    pages.add(2);
    pages.add(3);
    pages.add(4);
  }

  if (currentPage >= totalPages - 2) {
    pages.add(totalPages - 1);
    pages.add(totalPages - 2);
    pages.add(totalPages - 3);
  }

  const sorted = [...pages]
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);
  const items: PaginationItem[] = [];

  for (const [index, page] of sorted.entries()) {
    if (index > 0 && page - sorted[index - 1] > 1) {
      items.push('ellipsis');
    }
    items.push(page);
  }

  return items;
}

export function getPaginationHref(
  lang: Lang,
  page: number,
  categorySlug?: CategorySlug,
): string {
  const base = categorySlug
    ? getCategoryHref(lang, categorySlug)
    : routes[lang].blog;

  return page <= 1 ? base : `${base}page/${page}/`;
}
