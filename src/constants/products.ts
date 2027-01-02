import { products as routes } from "./navigation";

const details = {
  "/brass-inserts": {
    description: "Threaded and moulded inserts for durable, repeatable fastening.",
    alt: "Threaded brass inserts with knurled outer surfaces",
    objectPosition: "50% 28%",
  },
  "/brass-rods": {
    description: "Round, hexagonal and square stock for machining and fabrication.",
    alt: "Round, hexagonal and square brass rods",
    objectPosition: "50% 12%",
  },
  "/brass-billets": {
    description: "Round and cast stock for extrusion and further processing.",
    alt: "Stacked cylindrical brass billets",
    objectPosition: "50% 12%",
  },
  "/brass-scrap": {
    description: "Sorted turnings, honey brass and mixed scrap for recycling.",
    alt: "Mixed brass fittings and offcuts for recycling",
    objectPosition: "50% 99%",
  },
};

export type Product = (typeof routes)[number] & {
  number: string;
  description: string;
  alt: string;
  image: string;
  objectPosition: string;
};

export const products: Product[] = routes
  .filter((route): route is typeof route & { href: keyof typeof details } =>
    Object.hasOwn(details, route.href)
  )
  .map((route, index) => ({
    ...route,
    ...details[route.href],
    number: String(index + 1).padStart(2, "0"),
    image: `/images/home/products${route.href}.webp`,
  }));
