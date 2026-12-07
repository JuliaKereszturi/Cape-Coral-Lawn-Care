// ─────────────────────────────────────────────────────────────
// Astro Image Pipeline helper (SOP §5.2).
// Photos live in src/assets/images/, so Astro checks they exist at build time,
// converts them to WebP and adds width/height (no layout shift).
//
// Data files keep plain path strings like "/lawn-care.jpg" or
// "/images/services/pool-care.avif"; this file turns them into image imports.
// ─────────────────────────────────────────────────────────────
import { getImage } from 'astro:assets';

const files = import.meta.glob('../assets/images/**/*.{jpg,jpeg,png,webp,avif,gif}', { eager: true });

const byPath = new Map(); // "services/pool-care.avif" → image
const byName = new Map(); // "pool-care.avif" → image (first match, root folder wins)
for (const [file, mod] of Object.entries(files).sort(([a], [b]) => a.split('/').length - b.split('/').length)) {
  const rel = file.replace(/^.*\/assets\/images\//, '');
  byPath.set(rel.toLowerCase(), mod.default);
  const name = rel.split('/').pop().toLowerCase();
  if (!byName.has(name)) byName.set(name, mod.default);
}

/** "/images/services/x.jpg", "/x.jpg" or "x.jpg" → Astro image (or undefined if not found) */
export function img(path) {
  if (!path) return undefined;
  if (typeof path === 'object') return path; // already an import
  if (/^https?:\/\//.test(path)) return undefined; // remote (WordPress) images are passed through as-is
  const key = path.toLowerCase().replace(/^\/+/, '').replace(/^images\//, '');
  const found = byPath.get(key) || byName.get(key.split('/').pop());
  if (!found) throw new Error(`[images] "${path}" not found in src/assets/images/`);
  return found;
}

/** Optimized URL for places that need a plain URL (CSS backgrounds, data-attributes) */
export async function imgUrl(path, width = 1200) {
  if (/^https?:\/\//.test(path || '')) return path;
  const src = img(path);
  if (!src) return '';
  const out = await getImage({ src, width: Math.min(width, src.width), format: 'webp' });
  return out.src;
}
