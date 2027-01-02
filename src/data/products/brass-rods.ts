import type { ProductPage } from "@/types/productPage";

import { inquiryDetails } from "@/config/productInquiries";

const details = inquiryDetails("brass-rods", "sizes, material grades");
const name = details.productName;

export const brassRods: ProductPage = {
  name,
  catalogNumber: "02",
  hero: {
    title: "High-Quality Brass Rods for Industrial Applications",
    headingWidth: 650,
    description: "Dimensionally accurate brass stock for repeatable machining, fabrication and component manufacturing.",
    image: "/images/brass-rods/hero.webp",
  },
  overview: {
    title: "Machinable stock, shaped for the job.",
    description: "Brass rods combine machinability and corrosion resistance, making them useful for fittings, fasteners, electrical parts and turned components. Specify the cross-section, grade, length and size tolerance around your manufacturing process.",
  },
  gallery: [
    {
      id: "round-brass-rods",
      title: "Round Brass Rods",
      alt: "Round brass rods with circular cross-sections.",
    },
    {
      id: "hexagonal-brass-rods",
      title: "Hexagonal Brass Rods",
      alt: "Stacked brass rods with hexagonal cross-sections.",
    },
    {
      id: "square-brass-rods",
      title: "Square Brass Rods",
      alt: "Square-section brass rods arranged on a dark surface.",
    },
    {
      id: "custom-brass-rods",
      title: "Custom Brass Rods",
      alt: "Custom brass rods in various extruded cross-sectional shapes.",
    },
  ].map((item, index) => ({
    ...item,
    category: name.toUpperCase(),
    number: String(index + 1).padStart(2, "0"),
    image: `/images/brass-rods/gallery/${item.id}.webp`,
  })),
  inquiry: {
    ...details,
    showSample: false,
    showClear: false,
    title: "Brass Rods inquiry",
    submitLabel: "Request Brass Rod Quotation",
    fields: [
      {
        id: "shape", kind: "select", label: "Rod Shape *", required: true,
        placeholder: "Select an option",
        options: ["Round", "Hexagonal", "Square", "Custom / Other"],
      },
      {
        id: "size", kind: "text", label: "Required Diameter / Size *", required: true,
        placeholder: "Enter required diameter / size",
      },
      {
        id: "grade", kind: "text", label: "Material Grade", required: false,
        placeholder: "Enter material grade", fullWidth: true,
      },
      {
        id: "quantity", kind: "quantity", label: "Quantity (KG / Ton) *", required: true,
        placeholder: "Enter quantity (kg / ton)", fullWidth: true, units: ["KG", "Ton"],
      },
    ],
  },
};
