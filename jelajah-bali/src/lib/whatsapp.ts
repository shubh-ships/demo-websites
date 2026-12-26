import { whatsappNumber } from "./env";

/**
 * With no number configured the link has no recipient, so a demo can never message a stranger:
 * WhatsApp opens with the text ready and asks who to send it to.
 */
export const whatsappLink = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
