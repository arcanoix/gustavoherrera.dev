import { FaGlobe } from "react-icons/fa"
import { PiLinkSimpleBold } from "react-icons/pi"

export const PROJECTS = {
  en: [
    {
      id: "dgcost",
      title: "DgCost",
      description: "DgCost is a simple cost calculation tool for gastronomy.",
      tags: ["TypeScript", "PLpgSQL", "css"],
      comingSoon: false,
      links: [
        {
          name: "DgCost Website",
          url: "https://www.dgcost.online/",
          icon: FaGlobe,
        },
      ],
    },
    {
      id: "bakery",
      title: "DGBakeryCake Landing Page",
      description: "Landing page for Cake Bakery, a pastry business.",
      tags: ["JavaScript", "Next.js"],
      comingSoon: false,
      links: [
        {
          name: "Preview",
          url: "https://www.dgbakerycake.com/",
          icon: PiLinkSimpleBold,
        },
      ],
    },
    {
      id: "fogonia",
      title: "FogonIA SaaS Restaurant Management",
      description:
        "FogonIA is a SaaS restaurant management system that helps restaurants run their operations more efficiently.",
      tags: ["JavaScript", "Next.js"],
      comingSoon: true,
      links: [],
    },
  ],
  es: [
    {
      id: "dgcost",
      title: "DgCost",
      description:
        "DgCost es una herramienta sencilla de cálculo de costos para el mundo de la gastronomía.",
      tags: ["TypeScript", "PLpgSQL", "css"],
      comingSoon: false,
      links: [
        {
          name: "Sitio web de DgCost",
          url: "https://www.dgcost.online/",
          icon: FaGlobe,
        },
      ],
    },
    {
      id: "bakery",
      title: "Sitio web de DGBakeryCake",
      description:
        "Página de presentación para Cake Bakery, un emprendimiento de repostería.",
      tags: ["JavaScript", "Next.js"],
      comingSoon: false,
      links: [
        {
          name: "Vista previa",
          url: "https://www.dgbakerycake.com/",
          icon: PiLinkSimpleBold,
        },
      ],
    },
    {
      id: "fogonia",
      title: "FogonIA, SaaS de gestión para restaurantes",
      description:
        "FogonIA es un sistema SaaS de gestión de restaurantes que ayuda a administrar las operaciones de forma más eficiente.",
      tags: ["JavaScript", "Next.js"],
      comingSoon: true,
      links: [],
    },
  ],
}
