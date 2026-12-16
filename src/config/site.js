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
  // The quote forms use HubSpot, so only the opt-in form is here.
  gravityForms: {
    optIn: {
      formId: 1, // ← the opt-in form's ID in WordPress → Forms
      fields: {
        name: 1, // ← Field IDs: click each field in the form editor to see its ID
        phone: 3,
        email: 4,
        marketingConsent: 5,
        alertsConsent: 6,
      },
      nameMode: "split", // Name field with First + Last
      consentType: "checkbox", // "checkbox" = Checkboxes fields · "consent" = Consent fields
      checkboxValue: "Yes", // must match the checkbox choice's value in Gravity Forms
    },
  },

  // ── Tracking ─────────────────────────────────────────────────
  // Google Tag Manager + the Google Ads tag load on every page.
  // The Google Ads lead conversion fires ONLY on /thankyou/ after a real quote request.
  // A Vercel environment variable with the same name overrides the value here.
  // To switch one off, set it to "".
  tracking: {
    gtmId: env.PUBLIC_GTM_ID || "GTM-PH54R5X",
    googleAdsId: env.PUBLIC_GOOGLE_ADS_ID || "AW-11145254205",
    googleAdsConversion:
      env.PUBLIC_GOOGLE_ADS_CONVERSION || "AW-11145254205/kVQFCPT00u8YEL2qvMIp",
    metaPixelId: env.PUBLIC_META_PIXEL_ID || "", // Meta (Facebook) Pixel ID, if you add one later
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
