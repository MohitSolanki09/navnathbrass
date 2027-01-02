import type { ProductGalleryItem } from "@/components/common/ProductGalleryCard";

export const brassInsertsGallery: readonly ProductGalleryItem[] = [
  {
    id: "threaded-brass-inserts",
    title: "Threaded Brass Inserts",
    alt: "Knurled threaded brass inserts with internal threads.",
  },
  {
    id: "moulding-inserts",
    title: "Moulding Inserts",
    alt: "Brass moulding insert with diagonal knurling and internal threading.",
  },
  {
    id: "cpvc-brass-inserts",
    title: "CPVC Brass Inserts",
    alt: "Threaded brass inserts for CPVC fittings.",
  },
  {
    id: "ppr-brass-inserts",
    title: "PPR Brass Inserts",
    alt: "Brass threaded inserts for PPR fittings.",
  },
  {
    id: "custom-brass-inserts",
    title: "Custom Brass Inserts",
    alt: "Assortment of custom-machined brass inserts in different shapes.",
  },
].map((item, index) => ({
  ...item,
  number: String(index + 1).padStart(2, "0"),
  category: "BRASS INSERTS",
  image: `/images/brass-inserts/gallery/${item.id}.webp`,
}));
