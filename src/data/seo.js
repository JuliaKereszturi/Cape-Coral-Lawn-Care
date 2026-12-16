// ─────────────────────────────────────────────────────────────
// Page titles and meta descriptions carried over from the current
// capecorallawncare.com, so pages keep the wording they already rank with.
//
// Keyed by the page address. A page listed here uses this title and description
// instead of the one written in its own file. A page NOT listed here keeps its own.
// To change a page's Google title or description, edit it here.
// Leave description out to keep the page's own description.
// ─────────────────────────────────────────────────────────────

const FAST =
  "Cape Coral Lawn Care | Fast & Affordable Lawn Care Services in Cape Coral, Florida";
const loc = (place, state = `${place}, FL`) =>
  `Lawn Care in ${place} | Cape Coral Lawn Care – ${state}`;
const locDesc = (place, ending = "healthy") =>
  `Expert lawn care services in ${place}, FL. Cape Coral Lawn Care offers mowing, landscaping, and maintenance to keep your lawn ${ending}.`;

export const SEO_OVERRIDES = {
  // ── Main pages ──
  "/": {
    title: "Cape Coral Lawn Care | Expert Lawn Mowing, Trimming & Landscaping",
    description:
      "Expert lawn care in Cape Coral, FL. We offer expert mowing, trimming, and landscaping with flexible scheduling and honest pricing. Get your free quote!",
  },
  "/services/": {
    title:
      "Lawn Care Services in Cape Coral | Cape Coral Lawn Care – Cape Coral, FL",
    description:
      "Expert lawn care in Cape Coral, FL. Cape Coral Lawn Care offers mowing, landscaping, and maintenance services to keep your lawn healthy and beautiful.",
  },
  "/team/": {
    title: "Cape Coral Lawn Care Team – Local Experts in Lawn Care",
    description:
      "Meet the experts behind Cape Coral Lawn Care—local pros in lawn maintenance, landscaping, and yard care in Cape Coral, FL.",
  },
  "/blog/": {
    title: "Lawn Care Tips & Insights | Cape Coral Lawn Care – Cape Coral, FL",
    description:
      "Stay informed with expert lawn care advice from Cape Coral Lawn Care. Tips on mowing, landscaping, and sustainable practices for Cape Coral, FL homeowners.",
  },
  "/locations/": {
    title: "Service Areas | Cape Coral Lawn Care – Cape Coral, FL",
    description:
      "Serving Cape Coral and surrounding areas, Cape Coral Lawn Care offers expert lawn care services including mowing, landscaping, and maintenance.",
  },
  "/pricing/": {
    // New page (not on the current site), titled in the same style as the others
    title: "Lawn Care Pricing | Cape Coral Lawn Care – Cape Coral, FL",
  },
  "/opt-in/": { title: `Opt-In - ${FAST}` },
  "/privacy-policy/": { title: `Privacy Policy - ${FAST}` },
  "/terms-of-service/": { title: `TOS - ${FAST}` },

  // ── Stand-alone pages ──
  "/one-time-cuts/": { title: `One Time Cuts - ${FAST}` },
  "/rock-bed-services/": { title: `Rock Bed Services - ${FAST}` },
  "/pet-waste-removal-services/": {
    title: `Pet Waste Removal Services - ${FAST}`,
    description:
      "Cape Coral Lawn Care offers reliable Pet Waste Removal Services to keep your yard clean and safe for pets and family alike.",
  },

  // ── Services ──
  "/services/lawn-mowing-maintenance/": {
    title: "Lawn Mowing in Cape Coral | Cape Coral Lawn Care – Cape Coral, FL",
    description:
      "Expert lawn mowing in Cape Coral, FL. Cape Coral Lawn Care provides professional mowing, edging, and debris removal for a pristine lawn.",
  },
  "/services/lawn-cleaning-maintenance/": {
    title:
      "Lawn Cleaning & Maintenance | Cape Coral Lawn Care – Cape Coral, FL",
    description:
      "Professional lawn cleaning in Cape Coral, FL. Cape Coral Lawn Care offers debris removal, power washing, and more to keep your lawn pristine.",
  },
  "/services/landscaping-design-and-maintenance/": {
    title:
      "Landscaping & Design in Cape Coral | Cape Coral Lawn Care – Cape Coral, FL",
    description:
      "Expert landscaping design and maintenance in Cape Coral, FL. Cape Coral Lawn Care creates beautiful outdoor spaces with custom designs and ongoing care.",
  },
  "/services/irrigation-system-repair-maintenance/": {
    title:
      "Irrigation Repair & Maintenance | Cape Coral Lawn Care – Cape Coral, FL",
    description:
      "Reliable irrigation system repair and maintenance in Cape Coral, FL. Cape Coral Lawn Care offers efficient solutions to keep your system running smoothly.",
  },
  "/services/lawn-seeding-maintenance/": {
    title: "Lawn Seeding & Maintenance | Cape Coral Lawn Care – Cape Coral, FL",
    description:
      "Promote lush growth with professional lawn seeding and maintenance in Cape Coral, FL. Cape Coral Lawn Care offers expert seeding, aeration, and care.",
  },
  "/services/mulch-and-rock-maintenance/": {
    title: "Mulch & Rock Maintenance | Cape Coral Lawn Care – Cape Coral, FL",
    description:
      "Mulch and rock maintenance in Cape Coral, FL. Cape Coral Lawn Care offers installation, upkeep, and weed prevention for your landscape.",
  },
  "/services/plant-care-maintenance/": {
    title: "Plant Care & Maintenance | Cape Coral Lawn Care – Cape Coral, FL",
    description:
      "Expert plant care in Cape Coral, FL. Cape Coral Lawn Care offers pruning, fertilization, and seasonal maintenance to keep your plants healthy.",
  },
  "/services/weeding-maintenance/": {
    title: "Weeding Maintenance | Cape Coral Lawn Care – Cape Coral, FL",
    description:
      "Professional weeding services in Cape Coral, FL. Cape Coral Lawn Care offers effective weed removal to keep your lawn neat and healthy.",
  },
  "/services/tree-and-shrub-trimming/": {
    title: "Tree & Shrub Trimming | Cape Coral Lawn Care – Cape Coral, FL",
    description:
      "Professional tree and shrub trimming in Cape Coral, FL. Cape Coral Lawn Care enhances your landscape with expert pruning for health and aesthetics.",
  },

  // ── Locations ──
  "/locations/cape-coral/": {
    title: loc("Cape Coral"),
    description:
      "Providing expert lawn care in Cape Coral, FL. Trusted local professionals delivering mowing, landscaping, and maintenance for a pristine, healthy lawn.",
  },
  "/locations/fort-myers/": {
    title: loc("Fort Myers"),
    description:
      "Lawn care services in Fort Myers, FL. Cape Coral Lawn Care offers mowing, landscaping, and maintenance to keep your lawn healthy.",
  },
  "/locations/cape-coral-fort-myers/": {
    title: loc("Cape Coral-Fort Myers", "Cape Coral, FL"),
    description:
      "Lawn care services in Cape Coral-Fort Myers, FL. Cape Coral Lawn Care offers mowing, landscaping, and maintenance to keep your lawn healthy.",
  },
  "/locations/fort-myers-beach/": {
    title: loc("Fort Myers Beach"),
    description: locDesc("Fort Myers Beach"),
  },
  "/locations/sanibel/": {
    title: loc("Sanibel"),
    description: locDesc("Sanibel"),
  },
  "/locations/captiva/": {
    title: loc("Captiva"),
    description: locDesc("Captiva", "healthy and beautiful"),
  },
  "/locations/bokeelia/": {
    title: loc("Bokeelia"),
    description: locDesc("Bokeelia", "lush and healthy"),
  },
  "/locations/iona/": { title: loc("Iona"), description: locDesc("Iona") },
  "/locations/north-fort-myers/": {
    title: `North Fort Myers - ${FAST}`,
    description:
      "Top-quality lawn care services in North Fort Myers! Offering expert mowing, landscaping, and maintenance to keep your lawn well-maintained all year long.",
  },
};

/** Looks up a page by its address (with or without the trailing slash). */
export function seoFor(pathname = "/") {
  const p = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return SEO_OVERRIDES[p] || null;
}
