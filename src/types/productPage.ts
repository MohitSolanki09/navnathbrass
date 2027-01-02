import type { ProductGalleryItem } from "@/components/common/ProductGalleryCard";
import type { InquiryConfig } from "./inquiry";

export interface ProductPage {
  name: string;
  catalogNumber: string;
  hero: { title: string; description: string; image: string; headingWidth?: number };
  overview: { title: string; description: string };
  gallery: readonly ProductGalleryItem[];
  inquiry: InquiryConfig;
}
