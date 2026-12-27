export const categories = [
  { id: "cleansers", label: "Cleansers" },
  { id: "serums", label: "Serums" },
  { id: "moisturisers", label: "Moisturisers" },
  { id: "sun-protection", label: "Sun Protection" },
];

/*
 * The one source of product information. The order is the order of use.
 *
 * price        sample price in pence (see store.js)
 * stock        "in-stock", "low-stock" or "out-of-stock"
 * ingredients  only what the packaging names; extend from the full lists
 * images       the first is the main photo, the second shows on hover
 */
export const products = [
  {
    id: "AUR-001",
    slug: "hydrating-facial-cleanser",
    name: "Hydrating Facial Cleanser",
    category: "cleansers",
    size: "150ml",
    price: 2400,
    stock: "in-stock",
    featured: true,
    description:
      "A gentle daily wash that clears the day away and leaves skin comfortable.",
    fullDescription:
      "The first step, morning and evening. It lifts away sunscreen, make-up and the general business of the day, then rinses clean so whatever comes next can sit directly on skin.",
    benefits: [
      "Cleanses without a stripped, tight feeling",
      "Gentle enough to use twice a day",
      "Leaves skin ready for serum",
    ],
    ingredients: [],
    when: "Morning and evening, first",
    use: "Massage into damp skin, then rinse with lukewarm water.",
    images: [
      {
        src: "/images/site/facial-cleanser.jpeg",
        alt: "Sage green tube of Hydrating Facial Cleanser with a dark green cap.",
      },
      {
        src: "/images/site/facial-cleanser-travertine.jpeg",
        alt: "Hydrating Facial Cleanser standing on a travertine ledge.",
      },
      {
        src: "/images/site/facial-cleanser-detail.jpeg",
        alt: "Close view of the cleanser's label and gold line.",
      },
    ],
    related: [
      "vitamin-c-brightening-serum",
      "hyaluronic-acid-serum",
      "daily-moisturising-cream",
    ],
  },
  {
    id: "AUR-002",
    slug: "vitamin-c-brightening-serum",
    name: "Vitamin C Brightening Serum",
    category: "serums",
    size: "30ml",
    price: 4200,
    stock: "in-stock",
    featured: true,
    description: "A light morning serum for skin that looks dull or uneven.",
    fullDescription:
      "A fluid, fast-settling serum for the start of the day. Vitamin C is joined by Kakadu plum and hyaluronic acid, so skin looks fresh and feels hydrated before cream goes on.",
    benefits: [
      "Helps dull skin look brighter",
      "Light texture that layers under cream and SPF",
      "Hydrates as it settles",
    ],
    ingredients: ["Vitamin C", "Kakadu plum", "Hyaluronic acid"],
    when: "Morning, after cleansing",
    use: "Press a few drops into clean, dry skin. Follow with cream and sunscreen.",
    images: [
      {
        src: "/images/site/vitamin-c-serum.jpeg",
        alt: "Clear glass dropper bottle of Vitamin C Brightening Serum with a green bulb.",
      },
      {
        src: "/images/site/vitamin-c-detail.jpeg",
        alt: "Close view of pale gold serum in the Vitamin C bottle.",
      },
    ],
    related: [
      "daily-moisturising-cream",
      "spf-50-daily-sunscreen",
      "hydrating-facial-cleanser",
    ],
  },
  {
    id: "AUR-003",
    slug: "hyaluronic-acid-serum",
    name: "Hyaluronic Acid Serum",
    category: "serums",
    size: "30ml",
    price: 3800,
    stock: "in-stock",
    featured: true,
    description: "Weightless hydration for skin that feels tight or thirsty.",
    fullDescription:
      "Water, held where skin can feel it. This is the quiet serum of the pair: no scent of effort, no residue, just a supple surface for the cream that follows.",
    benefits: [
      "Hydrates without weight or shine",
      "Leaves skin feeling supple",
      "Sits easily beneath any cream",
    ],
    ingredients: ["Hyaluronic acid"],
    when: "Evening, after cleansing",
    use: "Smooth a few drops over skin while it is still slightly damp.",
    images: [
      {
        src: "/images/site/hyaluronic-acid-serum.jpeg",
        alt: "Frosted glass dropper bottle of Hyaluronic Acid Serum in soft light.",
      },
      {
        src: "/images/site/hyaluronic-acid-detail.jpeg",
        alt: "Close view of the frosted Hyaluronic Acid Serum bottle.",
      },
    ],
    related: [
      "overnight-repair-cream",
      "daily-moisturising-cream",
      "hydrating-facial-cleanser",
    ],
  },
  {
    id: "AUR-004",
    slug: "daily-moisturising-cream",
    name: "Daily Moisturising Cream",
    category: "moisturisers",
    size: "50ml",
    price: 3600,
    stock: "in-stock",
    featured: true,
    description: "An everyday cream that softens skin and sits well under SPF.",
    fullDescription:
      "The cream you stop noticing, which is the point. It softens, settles and stays put, giving sunscreen an even surface to go over.",
    benefits: [
      "Softens and moisturises",
      "Settles quickly under sunscreen",
      "Suited to daily use on face and neck",
    ],
    ingredients: [],
    when: "Morning, after serum",
    use: "Warm a small amount between fingertips and press over face and neck.",
    images: [
      {
        src: "/images/site/daily-cream.jpeg",
        alt: "Green glass jar of Daily Moisturising Cream with a champagne gold lid.",
      },
      {
        src: "/images/site/daily-cream-detail.jpeg",
        alt: "Close view of the Daily Moisturising Cream jar and brushed lid.",
      },
    ],
    related: [
      "spf-50-daily-sunscreen",
      "vitamin-c-brightening-serum",
      "overnight-repair-cream",
    ],
  },
  {
    id: "AUR-005",
    slug: "spf-50-daily-sunscreen",
    name: "SPF 50 Daily Sunscreen",
    category: "sun-protection",
    size: "50ml",
    price: 3200,
    stock: "in-stock",
    featured: true,
    description: "Broad spectrum protection to finish every morning.",
    fullDescription:
      "The last thing on and the one step never to skip. A broad spectrum SPF 50 made for every day of the year, not only the bright ones.",
    benefits: [
      "SPF 50, broad spectrum",
      "Made for daily wear on the face",
      "Goes on over cream as the final step",
    ],
    ingredients: [],
    when: "Morning, last",
    use: "Apply generously before going outside, and reapply through the day.",
    images: [
      {
        src: "/images/site/spf-50-sunscreen.jpeg",
        alt: "Cream coloured tube of SPF 50 Daily Sunscreen with a bronze cap.",
      },
      {
        src: "/images/site/sunscreen-and-overnight-cream.jpeg",
        alt: "SPF 50 Daily Sunscreen on travertine beside the Overnight Repair Cream.",
      },
    ],
    related: [
      "daily-moisturising-cream",
      "vitamin-c-brightening-serum",
      "hydrating-facial-cleanser",
    ],
  },
  {
    id: "AUR-006",
    slug: "overnight-repair-cream",
    name: "Overnight Repair Cream",
    category: "moisturisers",
    size: "50ml",
    price: 4800,
    stock: "in-stock",
    featured: true,
    description: "A richer cream to close the day and comfort skin overnight.",
    fullDescription:
      "The dark jar, for the dark hours. Richer than the daily cream and slower to settle, it is made to be the last thing skin meets before the pillow.",
    benefits: [
      "Rich, cushioning texture",
      "Comforts skin that feels dry by evening",
      "Leaves skin feeling soft in the morning",
    ],
    ingredients: [],
    when: "Evening, last",
    use: "Smooth over face and neck as the final step before sleep.",
    images: [
      {
        src: "/images/site/overnight-cream.jpeg",
        alt: "Deep green jar of Overnight Repair Cream with a champagne gold lid.",
      },
      {
        src: "/images/site/sunscreen-and-overnight-cream.jpeg",
        alt: "Overnight Repair Cream beside the SPF 50 Daily Sunscreen on travertine.",
      },
    ],
    related: [
      "hyaluronic-acid-serum",
      "hydrating-facial-cleanser",
      "daily-moisturising-cream",
    ],
  },
];

export const getProduct = (slug) =>
  products.find((product) => product.slug === slug);

export const getCategory = (id) =>
  categories.find((category) => category.id === id);
