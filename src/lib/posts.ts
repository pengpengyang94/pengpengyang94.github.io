import { getCollection, type CollectionEntry } from 'astro:content';
import { getCategory, type CategorySlug } from '../data/categories';
import { routes, type Lang } from '../data/site';

export type BlogPost = CollectionEntry<'blog'>;

export async function getPosts(lang: Lang): Promise<BlogPost[]> {
  const posts = await getCollection(
    'blog',
    (entry) => entry.data.lang === lang && !entry.data.draft,
  );

  return posts.sort((a, b) => {
    const byDate = b.data.date.getTime() - a.data.date.getTime();
    if (byDate !== 0) return byDate;

    return (b.data.order ?? 0) - (a.data.order ?? 0);
  });
}

export function getSlug(post: BlogPost): string {
  return post.data.postSlug;
}

export function getCategoryPosts(
  posts: BlogPost[],
  lang: Lang,
  categorySlug: CategorySlug,
): BlogPost[] {
  const category = getCategory(categorySlug);

  return category
    ? posts.filter((post) => post.data.category === category.label[lang])
    : [];
}

export function getPostHref(post: BlogPost): string {
  return `${routes[post.data.lang].blog}${encodeURIComponent(getSlug(post))}/`;
}

export async function getAlternatePostHref(post: BlogPost): Promise<string> {
  const otherLang: Lang = post.data.lang === 'zh' ? 'en' : 'zh';
  const otherPosts = await getPosts(otherLang);
  const match = otherPosts.find(
    (candidate) => getSlug(candidate) === getSlug(post),
  );

  return match ? getPostHref(match) : routes[otherLang].blog;
}

export function formatLongDate(date: Date, lang: Lang): string {
  if (lang === 'zh') {
    return `${date.getUTCFullYear()} 年 ${date.getUTCMonth() + 1} 月 ${date.getUTCDate()} 日`;
  }

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatShortDate(date: Date): string {
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');

  return `${date.getUTCFullYear()}.${month}.${day}`;
}
