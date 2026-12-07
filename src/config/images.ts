export const images = {
  navLogo: "/images/PRE-LOGO.svg",
  about: "/images/about.jpg",
  projects: {
    pos: "/images/premium-lite-pos.png",
    menu: "/images/menu.jpg",
    shop: "/images/obaid-ecommerce.png",
    delivery: "/images/delivery.jpg",
  },
} as const

export const imageWarmupList = [
  images.about,
  images.projects.pos,
  images.projects.menu,
  images.projects.shop,
  images.projects.delivery,
] as const