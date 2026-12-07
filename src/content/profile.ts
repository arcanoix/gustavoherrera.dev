export const links = {
  github: "https://github.com/arcanoix",
  linkedin: "https://www.linkedin.com/in/thavoo/",
  dev: "https://dev.to/arcanoix",
  x: "https://x.com/arcanoix_",
  freelancer: "https://www.freelancer.com/u/gustavoherrera84",
  whatsapp: "https://wa.me/+584121367894",
} as const

export const profile = {
  name: "Gustavo Herrera",
  alternateName: "Arcanoix",
  email: "gustavoh.2312@gmail.com",
  telephone: "+584121367894",
  image: "https://avatars.githubusercontent.com/u/6331999?v=4",
  jobTitle: {
    en: "AI Engineer & Senior Fullstack Developer",
    es: "Ingeniero de IA y desarrollador fullstack senior",
  },
  sameAs: Object.values(links),
} as const
