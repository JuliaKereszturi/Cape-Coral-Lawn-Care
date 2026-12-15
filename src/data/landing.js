// ─────────────────────────────────────────────────────────────
// Stand-alone landing pages that live at the ROOT of the site on the
// current WordPress site (capecorallawncare.com/one-time-cuts/ etc.).
// They keep the exact same URLs so links, ads and Google rankings keep working.
// Built by src/pages/[landing].astro. Compare the wording side by side with the
// current pages before launch and edit any text here.
// ─────────────────────────────────────────────────────────────

export const LANDING_PAGES = [
  {
    slug: "one-time-cuts",
    icon: "mower",
    seoTitle: "One-Time Lawn Cuts in Cape Coral, FL | Cape Coral Lawn Care",
    metaDescription:
      "Affordable, high-quality one-time lawn cuts in Cape Coral, FL. Code enforcement notices, homes for sale, vacation and out-of-town properties. Free quotes.",
    eyebrow: "One-time lawn cuts",
    h1: "Affordable & High-Quality One-Time Lawn Cuts",
    subtitle:
      "No contract, no commitment. Just a clean, professional cut when you need it.",
    introHeading: "A one-time cut when you need it most",
    intro: [
      "Not every yard needs a weekly plan. Sometimes you just need the grass handled once, done right and done fast. Our local crew delivers the same honest pricing and attention to detail on a one-time cut that our regular customers get every week.",
    ],
    listHeading: "Popular reasons for a one-time cut",
    list: [
      "Resolving a code enforcement notice",
      "Caring for a remote or out-of-town property",
      "Cleaning up before listing a home for sale",
      "Keeping things tidy while you are on vacation",
      "Temporary help while you recover from an injury or surgery",
    ],
    steps: [
      {
        title: "Request a free quote",
        text: "Call us or send the quick form with your address and what you need.",
      },
      {
        title: "Get an honest price",
        text: "We send a clear, no-obligation estimate before any work starts.",
      },
      {
        title: "We cut, edge and clean up",
        text: "Our crew mows, edges and blows off hard surfaces so the yard looks cared for.",
      },
    ],
    closing:
      "Need it done regularly after all? Ask about our weekly and bi-weekly lawn care plans.",
    related: [
      "lawn-mowing-maintenance",
      "lawn-cleaning-maintenance",
      "weeding-maintenance",
    ],
  },
  {
    slug: "rock-bed-services",
    icon: "rocks",
    seoTitle: "Rock Bed Installation in Cape Coral, FL | Cape Coral Lawn Care",
    metaDescription:
      "Affordable, high-quality rock bed installs in Cape Coral, FL. A low-maintenance, heat-resistant alternative to mulch, installed by a local team. Free estimates.",
    eyebrow: "Rock bed installs",
    h1: "Affordable & High Quality Rock Bed Installs",
    subtitle:
      "A clean, low-maintenance look that holds up to Southwest Florida heat.",
    introHeading: "Why homeowners choose rock beds",
    intro: [
      "Rock beds are a low-maintenance, heat-resistant alternative to mulch. They don't break down or need topping off every season, and they give your landscaping a clean, finished look that lasts.",
      "We design every bed around your home, your plants and the way water moves through your yard.",
    ],
    listHeading: "Benefits of a rock bed",
    list: [
      "Low maintenance compared to mulch",
      "Stands up to Florida sun and heat",
      "Helps keep weeds down",
      "A clean, finished look for your curb appeal",
      "Custom designs for your property",
    ],
    steps: [
      {
        title: "Consultation",
        text: "We visit your property, talk through your goals and measure the beds.",
      },
      {
        title: "Design & stone selection",
        text: "Pick the rock, border and layout that fit your home and budget.",
      },
      {
        title: "Installation",
        text: "We prep the beds and install the rock cleanly and evenly.",
      },
      {
        title: "Final quality check",
        text: "We walk the job with you to make sure everything looks right.",
      },
    ],
    closing:
      "Prefer mulch, or want both? We install and maintain mulch beds too.",
    related: [
      "mulch-and-rock-maintenance",
      "landscaping-design-and-maintenance",
      "weeding-maintenance",
    ],
  },
  {
    slug: "pet-waste-removal-services",
    icon: "broom",
    seoTitle:
      "Pet Waste Removal Services in Cape Coral, FL | Cape Coral Lawn Care",
    metaDescription:
      "Professional pet waste removal in Cape Coral, FL. Weekly or bi-weekly yard scooping so your lawn stays clean and usable. Free quotes.",
    eyebrow: "Pet waste removal",
    h1: "Professional Pet Waste Removal Services",
    subtitle:
      "Weekly or bi-weekly yard scooping, so you can enjoy your yard again.",
    introHeading: "A cleaner yard for you and your pets",
    intro: [
      "Pet waste is unpleasant to deal with and hard on your grass. Our team scoops your yard on a regular schedule so it stays clean, fresh and ready for kids, guests and pets.",
      "Already a lawn care customer? Ask about a discount when you add pet waste removal.",
    ],
    listHeading: "Why scoop on a schedule",
    list: [
      "A cleaner, better-smelling yard",
      "Healthier grass without burn spots",
      "More time to enjoy your yard",
      "Weekly or bi-weekly plans",
      "Discount for existing lawn care customers",
    ],
    steps: [
      {
        title: "Request a free quote",
        text: "Tell us about your yard and how many pets you have.",
      },
      { title: "Pick a schedule", text: "Choose weekly or bi-weekly service." },
      {
        title: "We keep it clean",
        text: "Our crew scoops the yard on every visit and bags the waste.",
      },
    ],
    closing: "Combine it with mowing for one simple schedule.",
    related: [
      "lawn-mowing-maintenance",
      "lawn-cleaning-maintenance",
      "weeding-maintenance",
    ],
  },
];
