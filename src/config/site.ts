export const site = {
  name: "Navnath Brass",
  email: "navnathbrass@gmail.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim(),
  subject: "Business Inquiry - Navnath Brass",
  description:
    "The new Navnath Brass website is coming soon. Explore our approach to precision in brass manufacturing and supply.",
};

export const contactHref = `mailto:${site.email}?subject=${encodeURIComponent(site.subject)}`;
