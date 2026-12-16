// ─────────────────────────────────────────────────────────────
// Every location page (/locations/<slug>/) is built from this file.
// Pages with `sections` show that local content; the rest use the
// standard local layout with the area's name. Add your own local
// facts to any area by giving it `intro` and `sections`.
// ─────────────────────────────────────────────────────────────

export const LOCATIONS = [
  {
    slug: "cape-coral",
    name: "Cape Coral",
    featured: true,
    short: "Mowing, landscaping and maintenance where we live and work.",
    tagline: "Always coming back to community.",
    intro: [
      "We're a group of Cape Coral locals who love lawn care, with years of experience caring for Southwest Florida grass, plants and flowers.",
      "We're based right here by the water, so taking care of Cape Coral is personal. That's home to us.",
    ],
    listHeading: "A few corners of Cape Coral we love",
    list: [
      "Del Prado, with its ranch-style homes and lush landscaping",
      "Pleasanton Ridge and its views",
      "Pine Island and the waterfront lifestyle",
      "Matlacha shops, waterfront eateries and galleries",
      "Cape Harbour festivals, dolphins, fishing and music",
      "Tarpon Point and Yacht Club for water sports",
    ],
    sections: [
      {
        title: "It's wild how many canals Cape Coral has",
        text: "Cape Coral has more than 400 miles of canals, more navigable waterways than any other city in the world. Waterfront yards come with their own challenges, from salt spray to seawall beds, and we know them well.",
      },
      {
        title: "Some of our best neighbors are burrowing owls",
        text: "Cape Coral is home to one of the largest burrowing owl populations in Florida. We work carefully around marked burrows and protected areas on the properties we maintain.",
      },
      {
        title: "And you can't beat Four Mile Cove Ecological Preserve",
        text: "Four Mile Cove is Cape Coral's largest public-access nature preserve, with boardwalks through a mangrove forest. It's a good reminder of how green this city can be.",
      },
    ],
  },
  {
    slug: "fort-myers",
    name: "Fort Myers",
    featured: true,
    short: "Landscaping, mowing and maintenance across Fort Myers.",
    tagline: "Plenty of history. And a lot of snowbirds.",
    intro: [
      "Fort Myers has a rich past and plenty of seasonal residents, and we want lawn care to be one less thing for every homeowner to think about.",
      "Snowbirds are only a small part of what Fort Myers is about. We're a short drive away in Cape Coral and take care of Fort Myers yards year-round, whether you're here or up north.",
    ],
    listHeading: 'Why it\'s called the "City of Palms"',
    list: [
      "Thomas Edison spent his winters in Fort Myers",
      "Edison and his wife donated royal palms along McGregor Boulevard",
      "Those palms earned Fort Myers its nickname",
    ],
    sections: [
      {
        title: "Fort Myers was home to a feather factory",
        text: "The S.A. Feather Factory made feather boas and headdresses for Las Vegas showgirls. Not something you expect next door.",
      },
      {
        title: "The name has a romantic backstory",
        text: "General David Twiggs named the fort after Abraham Myers, the officer who married his daughter.",
      },
      {
        title: "Ponce de León met his fate here",
        text: "The explorer was reportedly wounded by a Calusa arrow in this area and died soon after in Havana, Cuba.",
      },
    ],
  },
  {
    slug: "fort-myers-beach",
    name: "Fort Myers Beach",
    featured: true,
    short: "Dependable lawn services for Fort Myers Beach homes and rentals.",
  },
  {
    slug: "cape-coral-fort-myers",
    name: "Cape Coral – Fort Myers",
    short: "Lawn care across the Cape Coral–Fort Myers area.",
  },
  {
    slug: "sanibel",
    name: "Sanibel",
    short: "Mowing, landscaping and maintenance on Sanibel.",
  },
  {
    slug: "captiva",
    name: "Captiva",
    short: "Lawn upkeep and maintenance for Captiva properties.",
  },
  {
    slug: "bokeelia",
    name: "Bokeelia",
    short: "Year-round lawn care for Bokeelia residents.",
  },
  {
    slug: "st-james-city",
    name: "St. James City",
    short: "Lawn care services for St. James City homes.",
  },
  {
    slug: "buckingham",
    name: "Buckingham",
    short: "Customized lawn care plans for Buckingham lawns.",
  },
  {
    slug: "cypress-lake",
    name: "Cypress Lake",
    short: "Mowing, landscaping and upkeep in Cypress Lake.",
  },
  {
    slug: "fort-myers-shores",
    name: "Fort Myers Shores",
    short: "Seasonal lawn care tailored to Fort Myers Shores.",
  },
  {
    slug: "north-fort-myers",
    name: "North Fort Myers",
    short: "Dependable mowing, cleanup and landscaping in North Fort Myers.",
  },
  {
    slug: "suncoast-estates",
    name: "Suncoast Estates",
    short: "Mowing, landscaping and upkeep in Suncoast Estates.",
  },
  {
    slug: "tice-florida",
    name: "Tice",
    short: "Full-service lawn care for the Tice area.",
  },
  {
    slug: "villas",
    name: "Villas",
    short: "Mowing, landscaping and maintenance in Villas.",
  },
  {
    slug: "whiskey-creek",
    name: "Whiskey Creek",
    short: "Maintenance, landscaping and mowing in Whiskey Creek.",
  },
  {
    slug: "iona",
    name: "Iona",
    short: "Professional mowing, landscaping and maintenance in Iona.",
  },
  {
    slug: "lochmoor-waterway-estates",
    name: "Lochmoor Waterway Estates",
    short: "Year-round maintenance for Lochmoor Waterway Estates.",
  },
];

export const getLocation = (slug) => LOCATIONS.find((l) => l.slug === slug);
export const FEATURED_LOCATIONS = LOCATIONS.filter((l) => l.featured);
