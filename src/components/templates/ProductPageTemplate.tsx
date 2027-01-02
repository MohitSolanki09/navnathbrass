import WhatsAppButton from "@/components/common/WhatsAppButton";
import ProductHeroSection from "@/components/sections/product/ProductHeroSection";
import ProductOverviewSection from "@/components/sections/product/ProductOverviewSection";
import ProductGallerySection from "@/components/sections/product/ProductGallerySection";
import ProductInquirySection from "@/components/sections/product/ProductInquirySection";
import type { ProductPage } from "@/types/productPage";

export default function ProductPageTemplate({ product }: { product: ProductPage }) {
  return (
    <main>
      <ProductHeroSection product={product} />
      <ProductOverviewSection overview={product.overview} />
      <ProductGallerySection items={product.gallery} />
      <ProductInquirySection config={product.inquiry} />
      <WhatsAppButton message={product.inquiry.whatsappMessage} />
    </main>
  );
}
