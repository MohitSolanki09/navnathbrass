import { site } from "@/config/site";

export function whatsappLink(message: string) {
  const number = site.whatsappNumber;
  if (!number || !/^[1-9]\d{6,14}$/.test(number)) {
    return { "aria-disabled": true, title: "WhatsApp inquiries are currently unavailable" } as const;
  }

  return {
    href: `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
    target: "_blank",
    rel: "noopener noreferrer",
  } as const;
}
