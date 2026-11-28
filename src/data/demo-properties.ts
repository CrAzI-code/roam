import type { ImageSource } from "expo-image";

export type StayCategory = "cabin" | "beach" | "city" | "villa";
export type StayCategoryFilter = "all" | StayCategory;

export type DemoProperty = {
  id: string;
  name: string;
  location: string;
  category: StayCategory;
  nightlyRate: number;
  rating: number;
  reviewCount: number;
  maxGuests: number;
  bedrooms: number;
  petsAllowed: boolean;
  amenities: readonly string[];
  tags: readonly string[];
  description: string;
  image: ImageSource;
};

export type SearchQuickFilter =
  | "category"
  | "budget"
  | "pets"
  | "hotTub"
  | "wifi"
  | "quiet";

export type SearchSortOrder = "best-match" | "price-low-to-high";

export const demoProperties: readonly DemoProperty[] = [
  {
    id: "lake-arrowhead-cabin",
    name: "Modern Cabin with Hot Tub",
    location: "Lake Arrowhead, CA",
    category: "cabin",
    nightlyRate: 289,
    rating: 4.97,
    reviewCount: 184,
    maxGuests: 6,
    bedrooms: 3,
    petsAllowed: true,
    amenities: ["Hot tub", "Fire pit", "Forest view", "Fast Wi-Fi"],
    tags: ["quiet", "secluded", "mountain", "pine forest", "lake"],
    description:
      "A quiet cedar hideaway tucked among the pines, with a private hot tub and outdoor fire pit.",
    image: {
      uri: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "bend-pine-cabin",
    name: "Pine Ridge A-Frame",
    location: "Bend, OR",
    category: "cabin",
    nightlyRate: 245,
    rating: 4.96,
    reviewCount: 126,
    maxGuests: 4,
    bedrooms: 2,
    petsAllowed: true,
    amenities: ["Fireplace", "Hot tub", "Forest view", "Free parking"],
    tags: ["woodland", "hiking", "dog friendly"],
    description:
      "A bright A-frame with a private hot tub, wood-burning fireplace, and trailheads just beyond the backyard.",
    image: {
      uri: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "malibu-coast-villa",
    name: "Ocean View Beach Villa",
    location: "Malibu, CA",
    category: "beach",
    nightlyRate: 425,
    rating: 4.97,
    reviewCount: 212,
    maxGuests: 8,
    bedrooms: 4,
    petsAllowed: false,
    amenities: ["Beach access", "Ocean view", "Outdoor shower"],
    tags: ["coast", "sunset", "surf", "seaside"],
    description:
      "A breezy coastal home above the sand with wide Pacific views and an easy beach walk.",
    image: {
      uri: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "palm-springs-pool-villa",
    name: "Palm Grove Pool House",
    location: "Palm Springs, CA",
    category: "villa",
    nightlyRate: 319,
    rating: 4.93,
    reviewCount: 98,
    maxGuests: 6,
    bedrooms: 3,
    petsAllowed: true,
    amenities: ["Private pool", "Hot tub", "Mountain view"],
    tags: ["sunny", "private", "desert", "relaxing"],
    description:
      "A mid-century desert retreat with a private pool, hot tub, and mountain-view patio.",
    image: {
      uri: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "portland-eastside-loft",
    name: "Eastside City Loft",
    location: "Portland, OR",
    category: "city",
    nightlyRate: 189,
    rating: 4.88,
    reviewCount: 143,
    maxGuests: 2,
    bedrooms: 1,
    petsAllowed: false,
    amenities: ["Walkable neighborhood", "Workspace", "Fast Wi-Fi"],
    tags: ["cafes", "restaurants", "downtown", "urban"],
    description:
      "A calm, light-filled loft a short walk from local coffee shops, restaurants, and parks.",
    image: {
      uri: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "big-bear-lake-cabin",
    name: "Cedar Moon Cabin",
    location: "Big Bear Lake, CA",
    category: "cabin",
    nightlyRate: 198,
    rating: 4.94,
    reviewCount: 167,
    maxGuests: 5,
    bedrooms: 2,
    petsAllowed: true,
    amenities: ["Hot tub", "Fire pit", "Forest view", "Free parking"],
    tags: ["quiet", "secluded", "mountain", "pine forest", "lake"],
    description:
      "A quiet mountain cabin with a private hot tub, a sunny deck, and easy access to Big Bear Lake.",
    image: {
      uri: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "tahoe-ridge-aframe",
    name: "Tahoe Ridge A-Frame",
    location: "South Lake Tahoe, CA",
    category: "cabin",
    nightlyRate: 365,
    rating: 4.91,
    reviewCount: 88,
    maxGuests: 6,
    bedrooms: 3,
    petsAllowed: true,
    amenities: ["Hot tub", "Fireplace", "Mountain view", "Free parking"],
    tags: ["quiet", "skiing", "alpine", "mountain", "lake", "woodland"],
    description:
      "A quiet alpine A-frame with a private hot tub close to the lake, ski lifts, and mountain trails.",
    image: {
      uri: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "sonoma-vineyard-cottage",
    name: "Vineyard Cottage",
    location: "Sonoma, CA",
    category: "cabin",
    nightlyRate: 298,
    rating: 4.89,
    reviewCount: 74,
    maxGuests: 4,
    bedrooms: 2,
    petsAllowed: false,
    amenities: ["Hot tub", "Garden", "Outdoor dining", "Free parking"],
    tags: ["wine country", "garden", "country", "peaceful"],
    description:
      "A private cottage among old vines, with a garden patio, hot tub, and tasting rooms nearby.",
    image: {
      uri: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "asheville-woodland-cabin",
    name: "Blue Ridge Hideaway",
    location: "Asheville, NC",
    category: "cabin",
    nightlyRate: 232,
    rating: 4.95,
    reviewCount: 119,
    maxGuests: 5,
    bedrooms: 2,
    petsAllowed: true,
    amenities: ["Fire pit", "Mountain view", "Hiking trails"],
    tags: ["quiet", "woodland", "mountain", "hiking"],
    description:
      "A light-filled cabin in the Blue Ridge foothills, a short drive from Asheville's food scene.",
    image: {
      uri: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "san-diego-coastal-bungalow",
    name: "Ocean Park Bungalow",
    location: "San Diego, CA",
    category: "beach",
    nightlyRate: 264,
    rating: 4.92,
    reviewCount: 156,
    maxGuests: 4,
    bedrooms: 2,
    petsAllowed: true,
    amenities: ["Beach access", "Outdoor shower", "Fast Wi-Fi"],
    tags: ["coast", "surf", "sunny", "walkable"],
    description:
      "A relaxed bungalow near the sand, neighborhood cafes, and the Pacific Beach boardwalk.",
    image: {
      uri: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "newport-beach-cottage",
    name: "Harbor Walk Cottage",
    location: "Newport Beach, CA",
    category: "beach",
    nightlyRate: 348,
    rating: 4.9,
    reviewCount: 91,
    maxGuests: 4,
    bedrooms: 2,
    petsAllowed: false,
    amenities: ["Beach access", "Bikes", "Outdoor dining"],
    tags: ["coast", "harbor", "sunset", "walkable"],
    description:
      "A breezy coastal cottage a few blocks from the harbor, local shops, and sandy beaches.",
    image: {
      uri: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "cannon-beach-retreat",
    name: "Haystack Rock Retreat",
    location: "Cannon Beach, OR",
    category: "beach",
    nightlyRate: 312,
    rating: 4.96,
    reviewCount: 203,
    maxGuests: 6,
    bedrooms: 3,
    petsAllowed: true,
    amenities: ["Beach access", "Ocean view", "Fireplace"],
    tags: ["coast", "seaside", "tide pools", "sunset"],
    description:
      "A warm coastal retreat with a fireplace and a short path to the famous shoreline.",
    image: {
      uri: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "seattle-capitol-hill-apartment",
    name: "Capitol Hill Corner Flat",
    location: "Seattle, WA",
    category: "city",
    nightlyRate: 176,
    rating: 4.87,
    reviewCount: 132,
    maxGuests: 2,
    bedrooms: 1,
    petsAllowed: false,
    amenities: ["Workspace", "Fast Wi-Fi", "Walkable neighborhood"],
    tags: ["cafes", "restaurants", "light rail", "urban"],
    description:
      "A comfortable city base close to Capitol Hill cafes, light rail, and neighborhood parks.",
    image: {
      uri: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "san-francisco-pacific-heights-flat",
    name: "Pacific Heights Flat",
    location: "San Francisco, CA",
    category: "city",
    nightlyRate: 238,
    rating: 4.93,
    reviewCount: 87,
    maxGuests: 3,
    bedrooms: 1,
    petsAllowed: true,
    amenities: ["Workspace", "Fast Wi-Fi", "Bay view"],
    tags: ["city", "cafes", "walkable", "neighborhood"],
    description:
      "A bright apartment with bay glimpses and easy walks to local bakeries and transit.",
    image: {
      uri: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "brooklyn-brownstone-loft",
    name: "Brooklyn Brownstone Loft",
    location: "Brooklyn, NY",
    category: "city",
    nightlyRate: 219,
    rating: 4.9,
    reviewCount: 111,
    maxGuests: 3,
    bedrooms: 1,
    petsAllowed: false,
    amenities: ["Workspace", "Kitchen", "Subway nearby"],
    tags: ["urban", "cafes", "restaurants", "neighborhood"],
    description:
      "A quiet brownstone apartment near neighborhood restaurants and a quick subway ride to Manhattan.",
    image: {
      uri: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "joshua-tree-desert-casita",
    name: "Desert Bloom Casita",
    location: "Joshua Tree, CA",
    category: "villa",
    nightlyRate: 289,
    rating: 4.98,
    reviewCount: 176,
    maxGuests: 4,
    bedrooms: 2,
    petsAllowed: true,
    amenities: ["Private pool", "Outdoor dining", "Desert view"],
    tags: ["desert", "stargazing", "sunny", "private"],
    description:
      "A design-forward casita with a plunge pool, wide desert views, and dark skies at night.",
    image: {
      uri: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "scottsdale-courtyard-villa",
    name: "Scottsdale Courtyard Villa",
    location: "Scottsdale, AZ",
    category: "villa",
    nightlyRate: 387,
    rating: 4.94,
    reviewCount: 105,
    maxGuests: 6,
    bedrooms: 3,
    petsAllowed: false,
    amenities: ["Private pool", "Hot tub", "Mountain view"],
    tags: ["desert", "sunny", "resort", "golf"],
    description:
      "A private courtyard villa with a pool, spa, and easy access to desert trails and golf.",
    image: {
      uri: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=85",
    },
  },
  {
    id: "santa-fe-adobe-house",
    name: "Sagebrush Adobe House",
    location: "Santa Fe, NM",
    category: "villa",
    nightlyRate: 254,
    rating: 4.91,
    reviewCount: 83,
    maxGuests: 4,
    bedrooms: 2,
    petsAllowed: true,
    amenities: ["Hot tub", "Private patio", "Fireplace", "Mountain view"],
    tags: ["desert", "art", "quiet", "historic"],
    description:
      "A restored adobe home with a private patio, hot tub, and kiva fireplace.",
    image: {
      uri: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
    },
  },
];

const categoryTerms: Record<StayCategory, readonly string[]> = {
  cabin: ["cabin", "cabins", "chalet", "a-frame", "lodge"],
  beach: ["beach", "beachfront", "ocean", "coast", "seaside"],
  city: ["city", "urban", "downtown", "loft"],
  villa: ["villa", "villas"],
};

const amenityTerms = [
  { words: ["hot tub", "jacuzzi"], amenity: "hot tub" },
  { words: ["fire pit", "firepit"], amenity: "fire pit" },
  { words: ["fireplace"], amenity: "fireplace" },
  { words: ["pool", "swimming pool"], amenity: "pool" },
  { words: ["beach access"], amenity: "beach access" },
  { words: ["ocean view", "sea view"], amenity: "ocean view" },
  { words: ["workspace", "work space"], amenity: "workspace" },
  { words: ["wi fi", "wifi", "wireless"], amenity: "wi fi" },
] as const;

const ignoredTerms = new Set([
  "a",
  "an",
  "and",
  "at",
  "find",
  "for",
  "get",
  "in",
  "me",
  "near",
  "night",
  "nights",
  "of",
  "per",
  "place",
  "stay",
  "stays",
  "the",
  "to",
  "under",
  "with",
]);

function normalizeText(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[-_]/g, " ")
    .toLowerCase();
}

function getBudget(query: string) {
  const match = query.match(
    /\b(?:under|below|less than|up to|max(?:imum)?|budget(?: of)?)\s*\$?\s*(\d{2,5})\b|\$\s*(\d{2,5})\b/i,
  );
  const value = Number(match?.[1] ?? match?.[2]);
  return Number.isFinite(value) && value > 0 ? value : null;
}

function getQueryCategory(query: string): StayCategory | null {
  for (const [category, words] of Object.entries(categoryTerms) as [
    StayCategory,
    readonly string[],
  ][]) {
    if (words.some((word) => query.includes(word))) {
      return category;
    }
  }
  return null;
}

function getRequiredAmenities(query: string) {
  return amenityTerms
    .filter(({ words }) => words.some((word) => query.includes(word)))
    .map(({ amenity }) => amenity);
}

const quickFilterOrder: readonly SearchQuickFilter[] = [
  "category",
  "budget",
  "pets",
  "hotTub",
  "wifi",
  "quiet",
];

const quickFilterAmenities = [
  { filter: "hotTub", amenity: "hot tub" },
  { filter: "wifi", amenity: "wi fi" },
] as const;

const categoryLabels: Record<StayCategory, string> = {
  cabin: "Cabins",
  beach: "Beach",
  city: "City",
  villa: "Villas",
};

export function getSearchQuickFilters(
  input: string,
  selectedCategory: StayCategoryFilter = "all",
): SearchQuickFilter[] {
  const query = normalizeText(input);
  const selected = new Set<SearchQuickFilter>();
  const category = getQueryCategory(query);

  if (selectedCategory !== "all" || category) {
    selected.add("category");
  }
  if (getBudget(query) !== null) {
    selected.add("budget");
  }
  if (/\b(?:pet friendly|pets allowed|dogs welcome|dog friendly)\b/.test(query)) {
    selected.add("pets");
  }
  if (getRequiredAmenities(query).includes("hot tub")) {
    selected.add("hotTub");
  }
  if (getRequiredAmenities(query).includes("wi fi")) {
    selected.add("wifi");
  }
  if (/\b(?:quiet|quieter|secluded|peaceful)\b/.test(query)) {
    selected.add("quiet");
  }

  return quickFilterOrder.filter((filter) => selected.has(filter));
}

export function getSearchQuickFilterLabel(
  filter: SearchQuickFilter,
  input: string,
  selectedCategory: StayCategoryFilter = "all",
) {
  const query = normalizeText(input);
  const category =
    selectedCategory === "all"
      ? getQueryCategory(query) ?? "cabin"
      : selectedCategory;

  switch (filter) {
    case "category":
      return categoryLabels[category];
    case "budget":
      return `Under $${getBudget(query) ?? 300}`;
    case "pets":
      return "Pet Friendly";
    case "hotTub":
      return "Hot Tub";
    case "wifi":
      return "Wi-Fi";
    case "quiet":
      return "Quieter";
  }
}

function getIntentTerms(query: string) {
  let remaining = query;
  const phrasesToRemove = [
    ...Object.values(categoryTerms).flat(),
    ...amenityTerms.flatMap(({ words }) => words),
    "pet friendly",
    "pets allowed",
    "dogs welcome",
    "dog friendly",
    "quiet",
    "quieter",
    "secluded",
    "peaceful",
  ];

  for (const phrase of phrasesToRemove) {
    remaining = remaining.replaceAll(phrase, " ");
  }
  remaining = remaining.replace(
    /\b(?:under|below|less than|up to|max(?:imum)?|budget(?: of)?)\s*\$?\s*\d{2,5}\b|\$\s*\d{2,5}\b/g,
    " ",
  );

  return remaining
    .split(/[^a-z0-9]+/)
    .filter((term) => term.length > 1 && !ignoredTerms.has(term));
}

export function searchDemoProperties(
  input: string,
  selectedCategory: StayCategoryFilter = "all",
  activeFilters?: readonly SearchQuickFilter[],
) {
  const query = normalizeText(input);
  const budget = getBudget(query);
  const filters = activeFilters ?? getSearchQuickFilters(input, selectedCategory);
  const category =
    filters.includes("category") && selectedCategory !== "all"
      ? selectedCategory
      : filters.includes("category")
        ? getQueryCategory(query) ?? "cabin"
        : null;
  const requiresPets = filters.includes("pets");
  const requiredAmenities = getRequiredAmenities(query).filter((amenity) => {
    const filter = quickFilterAmenities.find(
      (quickFilter) => quickFilter.amenity === amenity,
    )?.filter;
    return filter === undefined || filters.includes(filter);
  });
  for (const { filter, amenity } of quickFilterAmenities) {
    if (
      filters.includes(filter) &&
      !requiredAmenities.includes(amenity)
    ) {
      requiredAmenities.push(amenity);
    }
  }
  const requiresQuiet = filters.includes("quiet");
  const intentTerms = getIntentTerms(query);

  return demoProperties.filter((property) => {
    if (category !== null && property.category !== category) {
      return false;
    }
    if (
      filters.includes("budget") &&
      property.nightlyRate > (budget ?? 300)
    ) {
      return false;
    }
    if (requiresPets && !property.petsAllowed) {
      return false;
    }
    if (
      !requiredAmenities.every((requested) =>
        property.amenities.some((amenity) =>
          normalizeText(amenity).includes(requested),
        ),
      )
    ) {
      return false;
    }
    if (
      requiresQuiet &&
      !property.tags.some((tag) =>
        ["quiet", "secluded", "peaceful"].includes(normalizeText(tag)),
      )
    ) {
      return false;
    }

    const searchableText = normalizeText(
      [
        property.name,
        property.location,
        property.category,
        property.description,
        ...property.amenities,
        ...property.tags,
      ].join(" "),
    );

    return intentTerms.every((term) => searchableText.includes(term));
  });
}

export function sortDemoProperties(
  properties: readonly DemoProperty[],
  input: string,
  sortOrder: SearchSortOrder,
) {
  if (sortOrder === "price-low-to-high") {
    return [...properties].sort(
      (first, second) => first.nightlyRate - second.nightlyRate,
    );
  }

  const intentTerms = getIntentTerms(normalizeText(input));
  const score = (property: DemoProperty) => {
    const name = normalizeText(property.name);
    const location = normalizeText(property.location);
    const details = normalizeText(
      [
        property.description,
        ...property.amenities,
        ...property.tags,
      ].join(" "),
    );

    return intentTerms.reduce(
      (total, term) =>
        total +
        (name.includes(term) ? 4 : location.includes(term) ? 3 : details.includes(term) ? 1 : 0),
      0,
    );
  };

  return [...properties].sort(
    (first, second) =>
      score(second) - score(first) ||
      second.rating - first.rating ||
      second.reviewCount - first.reviewCount,
  );
}
