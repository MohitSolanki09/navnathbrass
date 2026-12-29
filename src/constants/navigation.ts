export const home = { label: "Home", href: "/", available: true };

// Enable each route once its page is included in the static export.
export const products = [
  { label: "Brass Inserts", href: "/brass-inserts", available: false },
  { label: "Brass Rods", href: "/brass-rods", available: false },
  { label: "Brass Billets", href: "/brass-billets", available: false },
  { label: "Brass Scrap", href: "/brass-scrap", available: false },
];

export const navigation = [home, ...products];
