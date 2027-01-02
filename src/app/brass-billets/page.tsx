import type { Metadata } from "next";
import ProductPageTemplate from "@/components/templates/ProductPageTemplate";
import { site } from "@/config/site";
import { brassBillets } from "@/data/products/brass-billets";

const title = `${brassBillets.name} | ${site.name}`;
const description = brassBillets.hero.description;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: site.name, type: "website" },
};

export default function BrassBilletsPage() {
  return <ProductPageTemplate product={brassBillets} />;
}
