export const PROJECTS = {
  en: [
    {
      id: "tecnofact",
      title: "Tecnofact CFDI 4.0",
      inDevelopment: false,
      highlight: "120 clients · 300 TPS",
      problem:
        "Electronic billing for Tecnofact's clients had to meet the CFDI 4.0 standard.",
      solution:
        "Gustavo led the transition to CFDI 4.0 and designed a billing architecture on Kubernetes and cloud infrastructure.",
      result: "120 clients on CFDI 4.0, −85% validation errors, and 300 TPS.",
      tags: ["CFDI 4.0", "Kubernetes", "Go", "Python"],
      links: [] as { name: string; url: string }[],
    },
    {
      id: "dgcost",
      title: "DgCost",
      inDevelopment: false,
      highlight: "dgcost.online",
      problem: "A simple way to calculate costs in gastronomy.",
      solution: "DgCost is a simple cost-calculation tool for gastronomy.",
      result:
        "Published at dgcost.online. This site does not publish a separate impact figure for it.",
      tags: ["TypeScript", "PLpgSQL", "css"],
      links: [
        {
          name: "DgCost website",
          url: "https://www.dgcost.online/",
        },
      ],
    },
    {
      id: "fogonia",
      title: "FogonIA",
      inDevelopment: true,
      highlight: "SaaS · Next.js",
      problem: "Restaurant operations managed from one system.",
      solution:
        "FogonIA is a SaaS restaurant management system meant to help restaurants run their operations more efficiently.",
      result: "In development. No results are published yet.",
      tags: ["JavaScript", "Next.js"],
      links: [] as { name: string; url: string }[],
    },
  ],
  es: [
    {
      id: "tecnofact",
      title: "Tecnofact CFDI 4.0",
      inDevelopment: false,
      highlight: "120 clientes · 300 TPS",
      problem:
        "La facturación electrónica de los clientes de Tecnofact tenía que cumplir el estándar CFDI 4.0.",
      solution:
        "Gustavo lideró la transición a CFDI 4.0 y diseñó una arquitectura de facturación en Kubernetes y nube.",
      result:
        "120 clientes en CFDI 4.0, −85% de errores de validación y 300 TPS.",
      tags: ["CFDI 4.0", "Kubernetes", "Go", "Python"],
      links: [] as { name: string; url: string }[],
    },
    {
      id: "dgcost",
      title: "DgCost",
      inDevelopment: false,
      highlight: "dgcost.online",
      problem: "Calcular costos de forma sencilla en gastronomía.",
      solution:
        "DgCost es una herramienta sencilla de cálculo de costos para gastronomía.",
      result:
        "Publicada en dgcost.online. Este sitio no publica una cifra de impacto aparte.",
      tags: ["TypeScript", "PLpgSQL", "css"],
      links: [
        {
          name: "Sitio web de DgCost",
          url: "https://www.dgcost.online/",
        },
      ],
    },
    {
      id: "fogonia",
      title: "FogonIA",
      inDevelopment: true,
      highlight: "SaaS · Next.js",
      problem:
        "La operación de un restaurante, llevada desde un sistema de gestión.",
      solution:
        "FogonIA es un SaaS de gestión para restaurantes, para administrar la operación de forma más eficiente.",
      result: "En desarrollo. Todavía no hay resultados publicados.",
      tags: ["JavaScript", "Next.js"],
      links: [] as { name: string; url: string }[],
    },
  ],
}
