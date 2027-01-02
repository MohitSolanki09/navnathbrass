import { inquiryDetails } from "@/config/productInquiries";
import type { ProductPage } from "@/types/productPage";

const details = inquiryDetails("brass-scrap", "scrap types, quantity");
const name = details.productName;
const gallery = [
  {
    id: "brass-turning-scrap",
    title: "Brass Turning Scrap",
    alt: "Curled golden brass turnings and machining scrap.",
  },
  {
    id: "brass-honey-scrap",
    title: "Brass Honey Scrap",
    alt: "Assorted recycled brass fittings and threaded brass components.",
  },
  {
    id: "brass-mixed-scrap",
    title: "Brass Mixed Scrap",
    alt: "Mixed brass scrap containing metal strips, plates and assorted components.",
  },
  {
    id: "brass-rod-scrap",
    title: "Brass Rod Scrap",
    alt: "Round and hexagonal brass rod offcuts.",
  },
  {
    id: "brass-industrial-scrap",
    title: "Brass Industrial Scrap",
    alt: "Assorted industrial brass offcuts, rings and machined components.",
  },
].map((item, index) => ({
  ...item,
  category: name.toUpperCase(),
  number: String(index + 1).padStart(2, "0"),
  image: `/images/brass-scrap/gallery/${item.id}.webp`,
}));

export const brassScrap: ProductPage = {
  name,
  catalogNumber: "04",
  hero: {
    title: "Reliable Brass Scrap Supply for Industrial Recycling",
    headingWidth: 720,
    description: "Sorted brass scrap for recycling, remelting and industrial material recovery.",
    image: "/images/brass-scrap/hero.webp",
  },
  overview: {
    title: "Sorted brass for the next production cycle.",
    description: "Recycled brass can return to the manufacturing cycle as feedstock for remelting. Navnath Brass supplies turnings, honey brass, mixed scrap and production offcuts. Specify the category, composition requirements and delivery location when requesting a quote.",
  },
  gallery,
  inquiry: {
    ...details,
    title: "Brass Scrap inquiry",
    submitLabel: "Submit Scrap Inquiry",
    showSample: false,
    showClear: false,
    fields: [
      {
        id: "scrap-type",
        kind: "select",
        label: "Scrap Type *",
        required: true,
        placeholder: "Select an option",
        options: gallery.map(item => item.title),
      },
      {
        id: "quantity",
        kind: "quantity",
        label: "Required Quantity (KG / Ton) *",
        required: true,
        placeholder: "Enter required quantity (kg / ton)",
        units: ["KG", "Ton", "Tons"],
      },
    ],
  },
};
