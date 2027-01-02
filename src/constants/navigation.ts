export const home = { label: "Home", href: "/", available: true };

// Enable each route once its page is included in the static export.
export const products = [
  { label: "Brass Inserts", href: "/brass-inserts", available: true },
  { label: "Brass Rods", href: "/brass-rods", available: true },
  { label: "Brass Billets", href: "/brass-billets", available: true },
  { label: "Brass Scrap", href: "/brass-scrap", available: true },
];

export const navigation = [home, ...products];
