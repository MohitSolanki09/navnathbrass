import type { Metadata } from "next";
import ProductPageTemplate from "@/components/templates/ProductPageTemplate";
import { brassInserts } from "@/data/products/brass-inserts";
import { site } from "@/config/site";

const title = `Brass Inserts | ${site.name}`;
const description =
  "Precision-engineered brass inserts designed for reliable performance, strong threading and durability across industrial applications.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: site.name, type: "website" },
};

export default function BrassInsertsPage() {
  return <ProductPageTemplate product={brassInserts} />;
}
