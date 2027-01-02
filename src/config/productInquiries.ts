import { site } from "./site";

// Future submission handlers must resolve the slug here and reject unknown or unset destinations.
const destinations = {
  "brass-inserts": { productName: "Brass Inserts", recipientEmail: "insert@navnathbrass.com" },
  "brass-rods": { productName: "Brass Rods", recipientEmail: "rods@navnathbrass.com" },
  "brass-billets": { productName: "Brass Billets", recipientEmail: null },
  "brass-scrap": { productName: "Brass Scrap", recipientEmail: null },
} as const;

export type ProductSlug = keyof typeof destinations;

export function recipientFor(slug: string) {
  return Object.hasOwn(destinations, slug) ? destinations[slug as ProductSlug].recipientEmail : null;
}

export function inquiryDetails(slug: ProductSlug, interests: string) {
  const { productName } = destinations[slug];
  return {
    slug,
    productName,
    category: productName,
    recipientEmail: recipientFor(slug),
    whatsappMessage: `Hello ${site.name}, I am interested in your ${productName}.\nPlease share more information about available ${interests} and pricing.`,
  };
}
