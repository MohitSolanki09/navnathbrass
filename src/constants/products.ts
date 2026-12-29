import { products as routes } from "./navigation";

const details = {
  "/brass-inserts": {
    description: "Threaded and moulded inserts for durable, repeatable fastening.",
    alt: "Threaded brass inserts with knurled outer surfaces",
  },
  "/brass-rods": {
    description: "Round, hexagonal and square stock for machining and fabrication.",
    alt: "Round, hexagonal and square brass rods",
  },
  "/brass-billets": {
    description: "Round and cast stock for extrusion and further processing.",
    alt: "Stacked cylindrical brass billets",
  },
  "/brass-scrap": {
    description: "Sorted turnings, honey brass and mixed scrap for recycling.",
    alt: "Brass turnings and mixed scrap for recycling",
  },
};

export type Product = (typeof routes)[number] & {
  number: string;
  description: string;
  alt: string;
  image: string;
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
