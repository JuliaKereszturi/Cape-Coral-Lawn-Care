// ─────────────────────────────────────────────────────────────
// Universal WordPress API adapter (SOP §6.1).
// Works with WPGraphQL (…/graphql) or the REST API (…/wp-json/wp/v2),
// caches the full post list for the whole build, and has a Build Guard:
// if WordPress returns 0 posts, the build FAILS instead of publishing an empty blog.
//
// Only loaded when PUBLIC_BLOG_SOURCE=wordpress (see src/lib/posts.js).
// ─────────────────────────────────────────────────────────────
const API_URL = (
  import.meta.env?.PUBLIC_WORDPRESS_API_URL ||
  (typeof process !== "undefined"
    ? process.env?.PUBLIC_WORDPRESS_API_URL
    : "") ||
  ""
).replace(/\/$/, "");

const isGraphQL = API_URL.endsWith("/graphql");

function requireUrl() {
  if (!API_URL) {
    throw new Error(
      "[api] PUBLIC_WORDPRESS_API_URL is not set (e.g. https://wp.capecorallawncare.com/graphql)",
    );
  }
}

async function gql(query, variables = {}) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok)
    throw new Error(`[api] WPGraphQL HTTP ${res.status} from ${API_URL}`);
  const json = await res.json();
  if (json.errors?.length)
    throw new Error(
      `[api] WPGraphQL: ${json.errors.map((e) => e.message).join(" | ")}`,
    );
  return json.data;
}

// seo { title metaDesc } only exists when Yoast SEO + the "WPGraphQL Yoast SEO Addon" are installed.
// We ask for it first; if WordPress says the field doesn't exist, we ask again without it.
const allPostsQuery = (withSeo) => `
  query AllPosts($after: String) {
    posts(first: 100, after: $after, where: { status: PUBLISH, orderby: { field: DATE, order: DESC } }) {
      pageInfo { hasNextPage endCursor }
      nodes {
        slug title date modified excerpt content
        featuredImage { node { sourceUrl altText mediaDetails { width height } } }
        categories { nodes { name slug } }
        author { node { name } }
        ${withSeo ? "seo { title metaDesc }" : ""}
      }
    }
  }`;

async function fetchGraphQL() {
  let withSeo = true;
  let posts = [];
  let after = null;
  do {
    let data;
    try {
      data = await gql(allPostsQuery(withSeo), { after });
    } catch (err) {
      if (withSeo && /Cannot query field "seo"/.test(String(err.message))) {
        // No Yoast GraphQL addon on this WordPress: start over without the seo field
        withSeo = false;
        posts = [];
        after = null;
        data = await gql(allPostsQuery(false), { after });
      } else {
        throw err;
      }
    }
    posts.push(...data.posts.nodes);
    after = data.posts.pageInfo.hasNextPage
      ? data.posts.pageInfo.endCursor
      : null;
  } while (after);
  return posts.map((p) => ({
    ...p,
    categories: p.categories?.nodes ?? [],
    author: p.author?.node?.name ?? "",
    image: p.featuredImage?.node
      ? {
          src: p.featuredImage.node.sourceUrl,
          alt: p.featuredImage.node.altText || "",
          width: p.featuredImage.node.mediaDetails?.width,
          height: p.featuredImage.node.mediaDetails?.height,
        }
      : null,
  }));
}

async function fetchREST() {
  const posts = [];
  for (let page = 1; ; page++) {
    const res = await fetch(
      `${API_URL}/posts?_embed=1&per_page=100&page=${page}&status=publish`,
    );
    if (res.status === 400 && page > 1) break; // past the last page
    if (!res.ok)
      throw new Error(`[api] REST HTTP ${res.status} from ${API_URL}`);
    const batch = await res.json();
    posts.push(...batch);
    if (page >= Number(res.headers.get("x-wp-totalpages") || 1)) break;
  }
  return posts.map((p) => {
    const media = p._embedded?.["wp:featuredmedia"]?.[0];
    const yoast = p.yoast_head_json || {};
    return {
      slug: p.slug,
      title: p.title?.rendered ?? "",
      date: p.date,
      modified: p.modified,
      excerpt: p.excerpt?.rendered ?? "",
      content: p.content?.rendered ?? "",
      categories: (p._embedded?.["wp:term"]?.[0] || []).map((c) => ({
        name: c.name,
        slug: c.slug,
      })),
      author: p._embedded?.author?.[0]?.name ?? "",
      image: media
        ? {
            src: media.source_url,
            alt: media.alt_text || "",
            width: media.media_details?.width,
            height: media.media_details?.height,
          }
        : null,
      seo: { title: yoast.title || "", metaDesc: yoast.description || "" },
    };
  });
}

let cache = null;

/** Every published post, newest first (cached for the whole build) */
export async function getAllPosts() {
  if (cache) return cache;
  requireUrl();
  const posts = isGraphQL ? await fetchGraphQL() : await fetchREST();

  // Build Guard: never deploy an empty blog because WordPress was down or blocked
  if (!Array.isArray(posts) || posts.length === 0) {
    throw new Error(
      `[Build Guard] WordPress API (${API_URL}) returned 0 posts. Failing build to prevent an empty blog.`,
    );
  }

  cache = posts.sort((a, b) => new Date(b.date) - new Date(a.date));
  return cache;
}

/** getPosts() = full archive. getPosts({ perPage, page }) = one slice. */
export async function getPosts(options = {}) {
  const all = await getAllPosts();
  if (options.perPage === undefined && options.page === undefined) return all;
  const perPage = options.perPage ?? 12;
  const page = options.page ?? 1;
  return all.slice((page - 1) * perPage, page * perPage);
}

export async function getPostBySlug(slug) {
  return (await getAllPosts()).find((p) => p.slug === slug);
}
