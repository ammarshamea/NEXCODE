export const images = {
  navLogo: "/images/PRE-LOGO.svg",
  about: "/images/about.png",
  projects: {
    pos: "/images/premium-lite-pos.png",
    qr: "/images/premium-lite-qr.jpg",
    shop: "/images/obaid-ecommerce.png",
    erp: "/images/hoc-erp.jpg",
  },
} as const

export const imageWarmupList = [
  images.about,
  images.projects.pos,
  images.projects.qr,
  images.projects.shop,
  images.projects.erp,
] as const