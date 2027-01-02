import { inquiryDetails } from "@/config/productInquiries";
import type { ProductPage } from "@/types/productPage";

const details = inquiryDetails("brass-billets", "dimensions, grades");
const name = details.productName;
const gallery = [
  {
    id: "brass-round-billets",
    title: "Brass Round Billets",
    alt: "Solid round brass billets with circular cross-sections.",
  },
  {
    id: "brass-casting-billets",
    title: "Brass Casting Billets",
    alt: "Stacked cylindrical cast brass billets.",
  },
  {
    id: "custom-size-billets",
    title: "Custom Size Billets",
    alt: "Brass billets in various diameters and lengths.",
  },
].map((item, index) => ({
  ...item,
  category: name.toUpperCase(),
  number: String(index + 1).padStart(2, "0"),
  image: `/images/brass-billets/gallery/${item.id}.webp`,
}));

export const brassBillets: ProductPage = {
  name,
  catalogNumber: "03",
  hero: {
    title: "Premium Brass Billets – Quality Starts Here",
    headingWidth: 550,
    description: "Brass feedstock for extrusion, forging and downstream component production.",
    image: "/images/brass-billets/hero.webp",
  },
  overview: {
    title: "Reliable feedstock for downstream production.",
    description: "Brass billets are intermediate stock for processes such as extrusion and forging. Composition, dimensions and surface condition matter when preparing material for a finished component. Share your process and the required grade so the billet can be matched to its intended use.",
  },
  gallery,
  inquiry: {
    ...details,
    title: "Brass Billets inquiry",
    submitLabel: "Get Billet Pricing",
    showSample: false,
    showClear: false,
    fields: [
      {
        id: "billet-type", kind: "select", label: "Billet Type *", required: true,
        placeholder: "Select an option",
        options: gallery.map(item => item.title),
      },
      {
        id: "diameter", kind: "text", label: "Required Diameter *", required: true,
        placeholder: "Enter required diameter",
      },
      {
        id: "length", kind: "text", label: "Required Length", required: false,
        placeholder: "Enter required length",
      },
      {
        id: "grade", kind: "text", label: "Brass Grade / Composition", required: false,
        placeholder: "Enter brass grade / composition",
      },
      {
        id: "quantity", kind: "quantity", label: "Quantity (KG / Ton) *", required: true,
        placeholder: "Enter quantity (kg / ton)", fullWidth: true, units: ["KG", "Ton"],
      },
    ],
  },
};
