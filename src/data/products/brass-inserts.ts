import { brassInsertsGallery } from "@/constants/brassInserts";
import { brassInsertsInquiry } from "@/constants/inquiryFields";
import type { ProductPage } from "@/types/productPage";

export const brassInserts: ProductPage = {
  name: brassInsertsInquiry.productName,
  catalogNumber: "01",
  hero: {
    title: "Brass Inserts",
    description: "Precision-engineered brass inserts designed for reliable performance, strong threading and excellent durability across industrial applications.",
    image: "/images/brass-inserts/hero.webp",
  },
  overview: {
    title: "A strong thread in the right material.",
    description: "Brass inserts provide a durable threaded connection in plastics and other base materials. Navnath Brass supplies machined and moulding inserts for assemblies, plumbing systems and custom components. Specify the mating thread, body geometry and installation method to match your application.",
  },
  gallery: brassInsertsGallery,
  inquiry: brassInsertsInquiry,
};
