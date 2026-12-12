const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()
const siteUrl = import.meta.env.VITE_SITE_URL?.trim().replace(/\/$/, "")

const phones = [
  { tel: "+963959821743", display: "+963 959 821 743" },
  { tel: "+963939147397", display: "+963 939 147 397" },
] as const

export const site = {
  name: "Premium X",
  email: "premiumx@hoc.agency",
  phone: phones[0].tel,
  phoneDisplay: phones[0].display,
  phones,
  whatsapp: "https://wa.me/963959821743",
  facebook: "https://www.facebook.com/share/1FecsoqgT9/",
  instagram: "https://www.instagram.com/premiumlitepos?evlk=bXVkNzVyM3h6Ym13",
  location: {
    ar: "دمشق، سوريا",
    en: "Damascus, Syria",
  },
  map: {
    lat: 33.5188338,
    lng: 36.2916993,
    url: "https://www.google.com/maps/place/33.5188338,36.2916993",
  },
  formEndpoint: endpoint || "https://formsubmit.co/ajax/premiumx@hoc.agency",
  siteUrl: siteUrl || "",
  year: 2026,
} as const
