// ─────────────────────────────────────────────────────────────
// Where blog posts come from. One switch:
//
//   PUBLIC_BLOG_SOURCE=wordpress  → posts from WordPress (src/lib/api.js, with Build Guard)
//   (not set)                     → the Markdown posts in src/content/blog/  ← today
//
// It's a separate switch from PUBLIC_WORDPRESS_API_URL on purpose: the quote form
// needs that URL right away, but the blog should only switch once WordPress has posts.
// Every blog page reads posts through this file, so both sources look the same.
// ─────────────────────────────────────────────────────────────
import { getCollection } from 'astro:content';

export const PER_PAGE = 12;
export const useWordPress = String(import.meta.env.PUBLIC_BLOG_SOURCE || '').toLowerCase() === 'wordpress';

export const slugify = (s = '') =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const stripHtml = (html = '') =>
  html.replace(/<[^>]+>/g, ' ').replace(/&#8217;/g, '’').replace(/&#8220;|&#8221;/g, '"').replace(/&amp;/g, '&')
    .replace(/&hellip;|\[&hellip;\]/g, '…').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

let cache = null;

/**
 * Every post, newest first, in one shape:
 * { slug, title, date, modified, excerpt, html, image: {src, alt, width?, height?} | null,
 *   categories: [{ name, slug }], author, seo: { title, metaDesc } }
 */
export async function getPosts() {
  if (cache) return cache;

  if (useWordPress) {
    const { getAllPosts } = await import('./api.js');
    const wp = await getAllPosts();
    cache = wp.map((p) => ({
      slug: p.slug,
      title: stripHtml(p.title),
      date: new Date(p.date),
      modified: new Date(p.modified || p.date),
      excerpt: stripHtml(p.excerpt),
      html: p.content || '',
      image: p.image,
      categories: p.categories.filter((c) => c.slug && c.slug !== 'uncategorized'),
      author: p.author || '',
      seo: p.seo || {},
    }));
    return cache;
  }

  const entries = await getCollection('blog');
  cache = entries
    .map((e) => ({
      slug: e.id,
      title: e.data.title,
      date: e.data.pubDate,
      modified: e.data.updatedDate || e.data.pubDate,
      excerpt: e.data.description,
      html: e.rendered?.html || '',
      image: e.data.image ? { src: e.data.image, alt: e.data.imageAlt || '' } : null,
      categories: [{ name: e.data.category, slug: slugify(e.data.category) }],
      author: '',
      seo: {},
    }))
    .sort((a, b) => b.date - a.date);
  return cache;
}

/** { slug: { name, posts[] } } for category archives */
export async function getCategories() {
  const map = new Map();
  for (const post of await getPosts()) {
    for (const c of post.categories) {
      if (!map.has(c.slug)) map.set(c.slug, { name: c.name, slug: c.slug, posts: [] });
      map.get(c.slug).posts.push(post);
    }
  }
  return [...map.values()];
}

export const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
