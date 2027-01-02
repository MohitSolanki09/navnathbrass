import type { InquiryConfig } from "@/types/inquiry";
import { inquiryDetails } from "@/config/productInquiries";
import { brassInsertsGallery } from "./brassInserts";

export const brassInsertsInquiry: InquiryConfig = {
  ...inquiryDetails("brass-inserts", "types, specifications"),
  title: "Brass Inserts inquiry",
  submitLabel: "Submit Product Inquiry",
  showSample: true,
  showClear: true,
  fields: [
    {
      id: "insert-type",
      kind: "select",
      label: "Insert Type *",
      required: true,
      placeholder: "Select an option",
      options: brassInsertsGallery.map(({ title }) => title),
      sample: brassInsertsGallery[0].title,
    },
    {
      id: "thread",
      kind: "select",
      label: "Thread *",
      required: true,
      placeholder: "Select an option",
      // Provisional inquiry choices pending business confirmation.
      options: ["Metric", "BSP", "NPT", "Custom / As per drawing"],
      sample: "Metric",
    },
    {
      id: "grade",
      kind: "text",
      label: "Grade*",
      required: true,
      placeholder: "Enter material requirement",
      sample: "As per drawing",
    },
    {
      id: "quantity",
      kind: "quantity",
      label: "Required Quantity *",
      required: true,
      placeholder: "Enter required quantity",
      sample: "5000 pieces",
    },
  ],
  attachment: {
    label: "Upload Technical Drawing or Reference Image",
    hint: "PDF, JPG or PNG",
    formats: {
      ".pdf": "application/pdf",
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".png": "image/png",
    },
  },
};
