import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to merge tailwind classes safely.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Utility helper to generate WhatsApp link.
 * @param {string} phone - phone number with country code (e.g. 6281234567890)
 * @param {string} message - default message to send
 * @returns {string} url encoded whatsapp link
 */
export function buildWhatsAppLink(phone = "6281234567890", message = "Halo, saya tertarik dengan buku Silat Klasik.") {
  const encMessage = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encMessage}`;
}

/**
 * Helper to generate meta config
 */
export const getMetaConfig = ({ title, description, url = "https://silatklasik.com", image = "/seo-banner.jpg" }) => {
  const baseTitle = "Silat Klasik: Warisan Seni Bela Diri Nusantara";
  return {
    title: title ? `${title} | ${baseTitle}` : baseTitle,
    description: description || "Buku eksklusif yang mendokumentasikan falsafah, sejarah, dan teknik silat klasik Nusantara.",
    url,
    image,
  };
};
