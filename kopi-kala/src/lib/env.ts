export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
