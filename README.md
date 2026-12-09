# Cape Coral Lawn Care: Astro site

Astro 7 + plain JavaScript + plain CSS, deployed on Vercel, with a headless WordPress
at **wp.capecorallawncare.com** for forms (Gravity Forms) and, later, the blog.
Built to the same SOP (v3.0 + v5.2) as Coral Breeze Services.

## 1. Run it on your Mac

```bash
cd ~/Downloads/capecorallawncare
npm install
cp .env.example .env      # then fill in PUBLIC_WORDPRESS_API_URL
npm run dev               # http://localhost:4321
```

## 2. Put it on GitHub + Vercel

```bash
git init && git add -A && git commit -m "Cape Coral Lawn Care site"
# create an empty repo on GitHub, then:
git remote add origin https://github.com/<you>/capecorallawncare.git
git push -u origin main
```

In Vercel: **Add New → Project → import the repo** (framework: Astro). Then
**Settings → Environment Variables**:

| Name                                                                             | Value                                              |
| -------------------------------------------------------------------------------- | -------------------------------------------------- |
| `PUBLIC_WORDPRESS_API_URL`                                                       | `https://wp.capecorallawncare.com/graphql`         |
| `PUBLIC_BLOG_SOURCE`                                                             | empty for now → `wordpress` once WP has your posts |
| `PUBLIC_GOOGLE_ADS_ID` / `PUBLIC_GOOGLE_ADS_CONVERSION` / `PUBLIC_META_PIXEL_ID` | optional                                           |
| `PUBLIC_NOINDEX`                                                                 | `true` on **Preview only**, never Production       |

Redeploy after changing variables.

## 3. WordPress (wp.capecorallawncare.com)

1. **DNS (Cloudflare):** `A  wp → <your server IP>`, grey cloud. Run AutoSSL in cPanel.
2. **Plugins:** WPGraphQL, Gravity Forms, WPGraphQL for Gravity Forms, Yoast SEO + WPGraphQL Yoast addon.
3. **MU plugin:** upload `wordpress/mu-plugins/headless-cms-config.php` to `wp-content/mu-plugins/`.
   If your Vercel address isn't `cape-coral-lawn-care.vercel.app`, add it to the `$allowed` list.
4. **wp-config.php** (above "That's all, stop editing!"):
   ```php
   define( 'HEADLESS_FRONTEND_URL', 'https://capecorallawncare.com' );
   define( 'HEADLESS_CMS_HOST', 'wp.capecorallawncare.com' );
   define( 'CCLC_VERCEL_DEPLOY_HOOK', '' ); // Vercel → Settings → Git → Deploy Hooks
   ```
5. **Settings → Reading:** tick "Discourage search engines". **Permalinks:** Post name.
6. **Headless Blank theme** (`wordpress/headless-blank/`): upload to `wp-content/themes/`, and only
   activate it after capecorallawncare.com points to Vercel.

### Gravity Forms to create

IDs are set in `src/config/site.js → SITE.gravityForms`. Match them to your forms
(hover a form for its ID, click a field for its ID).

**Form 1 "Quote"**: Name (First + Last) · Phone (format `(###) ###-####`) · Email ·
"What do you need?" (Single Line Text or Drop Down) · Paragraph Text.
Defaults: `{ name: 1, phone: 3, email: 4, service: 5, message: 6 }`.

**Form 2 "Text Opt-In"**: Name · Phone · Email · two **Checkbox** fields, each with ONE choice whose
value is `Yes` (Marketing texts, Account alerts). Defaults: `{ name: 1, phone: 3, email: 4, marketingConsent: 5, alertsConsent: 6 }`.

Turn off Gravity Forms' own "Anti-spam honeypot" on both forms (the site has its own).

## 4. Where to change things

| What                                               | File                                                                             |
| -------------------------------------------------- | -------------------------------------------------------------------------------- |
| Phone, email, address, socials, form IDs, tracking | `src/config/site.js`                                                             |
| Services (11 pages)                                | `src/data/services.js`                                                           |
| Service areas (17 pages)                           | `src/data/locations.js`                                                          |
| Pricing, home FAQ, values                          | `src/data/home.js`                                                               |
| Colors & fonts                                     | `src/styles/global.css` (top)                                                    |
| Your real logo                                     | drop `logo.webp`/`.png`/`.svg` into `src/assets/brand/`                          |
| A hero photo                                       | drop `hero.jpg`/`.webp` into `src/assets/images/`                                |
| Legal pages                                        | `src/pages/privacy-policy.astro`, `terms-of-service.astro`, `mobile-terms.astro` |

## 5. Launch checklist (SOP §11)

- [ ] Quote form → `/thankyou/` → entry in Gravity Forms
- [ ] Opt-in form → entry with the checked consent(s)
- [ ] Mobile menu: Services/Locations panels, back, links close the drawer
- [ ] Canonicals end in `/`, one H1 and one JSON-LD `@graph` per page
- [ ] Rich Results Test on a service page (Service + FAQ)
- [ ] `/sitemap-index.xml` excludes `/thankyou/`; submit it in Search Console
- [ ] Old blog links `/Blog/<post>/` redirect to `/blog/<post>/`
