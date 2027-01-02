import type { Metadata } from "next";
import ProductPageTemplate from "@/components/templates/ProductPageTemplate";
import { site } from "@/config/site";
import { brassRods } from "@/data/products/brass-rods";

const title = `${brassRods.name} | ${site.name}`;
const description = brassRods.hero.description;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: site.name, type: "website" },
};

export default function BrassRodsPage() {
  return <ProductPageTemplate product={brassRods} />;
}
