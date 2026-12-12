const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()
const siteUrl = import.meta.env.VITE_SITE_URL?.trim().replace(/\/$/, "")

export const site = {
  name: "Premium X",
  email: "fares@premium-pos.com",
  phone: "+963959821743",
  phoneDisplay: "+963 959 821 743",
  whatsapp: "https://wa.me/963959821743",
  facebook: "https://www.facebook.com/premium",
  instagram: "https://www.instagram.com/premium",
  location: {
    ar: "دمشق، سوريا",
    en: "Damascus, Syria",
  },
  formEndpoint: endpoint || "https://formsubmit.co/ajax/fares@premium-pos.com",
  siteUrl: siteUrl || "",
  year: 2026,
} as const
