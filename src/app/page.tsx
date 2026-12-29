import HeroSection from "@/components/sections/home/HeroSection";
import AboutSection from "@/components/sections/home/AboutSection";
import ProductsSection from "@/components/sections/home/ProductsSection";
import WhyChooseUsSection from "@/components/sections/home/WhyChooseUsSection";
import ManufacturingSection from "@/components/sections/home/ManufacturingSection";
import QuoteBannerSection from "@/components/sections/home/QuoteBannerSection";

export default function Home() {
  return (
    <main>
      <HeroSection hasProducts />
      <AboutSection />
      <ProductsSection />
      <WhyChooseUsSection />
      <ManufacturingSection />
      <QuoteBannerSection />
    </main>
  );
}
