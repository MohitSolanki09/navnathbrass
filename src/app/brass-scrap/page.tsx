import type { Metadata } from "next";
import ProductPageTemplate from "@/components/templates/ProductPageTemplate";
import { site } from "@/config/site";
import { brassScrap } from "@/data/products/brass-scrap";

const title = `${brassScrap.name} | ${site.name}`;
const description = brassScrap.hero.description;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: site.name, type: "website" },
};

export default function BrassScrapPage() {
  return <ProductPageTemplate product={brassScrap} />;
}
