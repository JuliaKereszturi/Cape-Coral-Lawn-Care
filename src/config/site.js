// ─────────────────────────────────────────────────────────────
// Site-wide settings: the single source of truth (SOP §2).
// Edit these once and every page, the schema and the forms update.
// ─────────────────────────────────────────────────────────────

const env = import.meta.env;

export const SITE = {
  name: "Cape Coral Lawn Care",
  legalName: "Coral Breeze Services", // Cape Coral Lawn Care is a d/b/a of Coral Breeze Services
  url: "https://capecorallawncare.com",
  wpUrl: "https://wp.capecorallawncare.com",
  tagline: "Because your lawn deserves better than best.",
  description:
    "Affordable, honest, dependable lawn care in Cape Coral, FL. Mowing, edging, weeding, landscaping, irrigation and more from a local Cape Coral team. Free quotes.",

  phone: "(239) 323-0029",
  phoneHref: "tel:+12393230029",
  email: "team@capecorallawncare.com",

  address: "3405 SW 8th St, Cape Coral, FL 33991",
  addressParts: {
    street: "3405 SW 8th St",
    city: "Cape Coral",
    region: "FL",
    zip: "33991",
    country: "US",
  },
  geo: { lat: 26.6387953, lng: -82.0447974 },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=3405+SW+8th+St+Cape+Coral+FL+33991",

  portalUrl: "https://portal.gorilladesk.com/capecorallawncare",

  // Used for social shares and Google's business info (public/ so the URL never changes)
  ogImage: "/og-image.png",

  socials: [
    { label: "Facebook", href: "https://www.facebook.com/CapeCoralLawns" },
    {
      label: "Instagram",
      href: "https://www.instagram.com/capecorallawncare239/",
    },
    { label: "TikTok", href: "https://www.tiktok.com/@capecorallawncare" },
    { label: "YouTube", href: "https://www.youtube.com/@CapeCoralLawnCare" },
    { label: "X", href: "https://x.com/CapeCoralLawnCo" },
    { label: "Pinterest", href: "https://www.pinterest.com/capecorallawnco/" },
  ],

  // ── Gravity Forms on wp.capecorallawncare.com ─────────────────
  // Check these IDs in WordPress → Forms (hover a form to see its ID; click a field to see its ID).
  gravityForms: {
    quote: {
      formId: 1,
      fields: { name: 1, phone: 3, email: 4, service: 5, message: 6 },
      // 'first' = whole name in First (Last hidden) · 'split' = First + Last · 'text' = Single Line Text field
      nameMode: "split",
    },
    optIn: {
      formId: 2,
      fields: {
        name: 1,
        phone: 3,
        email: 4,
        marketingConsent: 5,
        alertsConsent: 6,
      },
      nameMode: "split",
    },
  },

  // ── Ad tracking. Leave the Vercel variables empty and nothing loads. ──
  tracking: {
    googleAdsId: env.PUBLIC_GOOGLE_ADS_ID || "",
    googleAdsConversion: env.PUBLIC_GOOGLE_ADS_CONVERSION || "",
    metaPixelId: env.PUBLIC_META_PIXEL_ID || "",
  },
};

export const NAV = [
  { label: "Services", href: "/services/", menu: "services" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Locations", href: "/locations/", menu: "locations" },
  {
    label: "About",
    href: "/team/",
    children: [
      { label: "Our Team", href: "/team/" },
      { label: "Blog", href: "/blog/" },
    ],
  },
  { label: "Contact", href: "/contact/" },
];
