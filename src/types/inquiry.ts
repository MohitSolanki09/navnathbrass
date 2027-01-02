import type { inquiryDetails } from "@/config/productInquiries";

export type InquiryField = {
  id: string;
  label: string;
  placeholder: string;
  required: boolean;
  sample?: string;
  fullWidth?: boolean;
} & (
  | { kind: "select"; options: readonly string[] }
  | { kind: "text" }
  | { kind: "quantity"; units?: readonly string[] }
);

export interface AttachmentConfig {
  label: string;
  hint: string;
  formats: Readonly<Record<string, string>>;
}

export interface InquiryFormConfig {
  category: ReturnType<typeof inquiryDetails>["category"];
  title: string;
  fields: readonly InquiryField[];
  submitLabel: string;
  showSample?: boolean;
  showClear?: boolean;
  attachment?: AttachmentConfig;
}

export type InquiryConfig = InquiryFormConfig & ReturnType<typeof inquiryDetails>;
