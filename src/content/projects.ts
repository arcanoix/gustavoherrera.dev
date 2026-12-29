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
      role: "Founder",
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
      id: "dayghost",
      title: "DayGhost Services",
      role: "CEO",
      inDevelopment: false,
      highlight: "Tech Consulting · SMBs",
      problem:
        "Small and medium businesses needed technology consulting, web platforms, hosting, and process optimization from one partner.",
      solution:
        "DayGhost Services is a technology consulting venture delivering custom web platforms, online stores, hosting, and process integrations for SMBs.",
      result:
        "Active consulting venture with temporary landing site at dayghost-page.vercel.app and active social channels.",
      tags: ["Consulting", "Web & Hosting", "Integrations", "SMBs"],
      links: [
        {
          name: "DayGhost Services (temp)",
          url: "https://dayghost-page.vercel.app/",
        },
      ],
      socials: [
        {
          platform: "x" as const,
          url: "https://x.com/dayghostservice",
          label: "DayGhost Services on X",
        },
        {
          platform: "tiktok" as const,
          url: "https://www.tiktok.com/@dayghostservice",
          label: "DayGhost Services on TikTok",
        },
        {
          platform: "instagram" as const,
          url: "https://www.instagram.com/dayghostservice",
          label: "DayGhost Services on Instagram",
        },
      ],
    },
    {
      id: "multi-llm-mcp",
      title: "multi-llm-mcp",
      role: "Creator",
      inDevelopment: false,
      highlight: "MCP · Multi-LLM",
      problem:
        "Coordinating multiple LLM providers and agent workflows requires fragmented tooling.",
      solution:
        "multi-llm-mcp provides a zero-dependency Node.js ESM MCP server with multi-provider routing and unified agent tools.",
      result:
        "Open source (MIT) on GitHub with MCP client compatibility, parallel multi-agent execution, and atomic agent hot-reload.",
      tags: ["MCP", "Multi-LLM", "ESM", "Parallel"],
      links: [
        {
          name: "GitHub repository",
          url: "https://github.com/arcanoix/multi-llm-mcp",
        },
      ],
    },
    {
      id: "dgbakerycake",
      title: "DGBakeryCake",
      inDevelopment: false,
      highlight: "dgbakerycake.com",
      problem:
        "An artisanal pastry brand needed an online catalog with direct WhatsApp ordering.",
      solution:
        "DGBakeryCake is a custom web catalog with product sections, gallery, recipe book, and WhatsApp order coordination.",
      result:
        "Published at dgbakerycake.com with source code available on GitHub.",
      tags: ["Next.js", "JavaScript"],
      links: [
        {
          name: "DGBakeryCake website",
          url: "https://www.dgbakerycake.com/",
        },
        {
          name: "GitHub repository",
          url: "https://github.com/arcanoix/dgbackerycake",
        },
      ],
    },
    {
      id: "ferreapp",
      title: "Ferreapp",
      inDevelopment: true,
      highlight: "POS · Multi-currency",
      problem:
        "A hardware store client (confidential) needed to eliminate multi-currency cash discrepancies, track fractional inventory sold by meter or kilo, and control stock transfers across branches.",
      solution:
        "Ferreapp is a custom multi-currency POS (USD, Bs., Zelle, COP) and fractional inventory platform with branch transfers, role-based permissions, and an audit trail.",
      result:
        "In active development for a confidential client. Live interactive preview available.",
      tags: ["POS", "Multi-currency", "Inventory", "Multi-branch"],
      links: [
        {
          name: "Live preview",
          url: "https://ferreapp-three.vercel.app/",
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
      role: "Founder",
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
      id: "dayghost",
      title: "DayGhost Services",
      role: "CEO",
      inDevelopment: false,
      highlight: "Consultoría · PyMEs",
      problem:
        "Las pequeñas y medianas empresas necesitaban consultoría tecnológica, presencia web, alojamiento y optimización de procesos con un solo aliado.",
      solution:
        "DayGhost Services es un emprendimiento de consultoría tecnológica que ofrece páginas web, tiendas en línea, hosting e integraciones para optimizar procesos en PyMEs.",
      result:
        "Emprendimiento activo con sitio temporal en dayghost-page.vercel.app y canales oficiales en redes sociales.",
      tags: ["Consultoría", "Web y Hosting", "Integraciones", "PyMEs"],
      links: [
        {
          name: "Sitio temporal de DayGhost",
          url: "https://dayghost-page.vercel.app/",
        },
      ],
      socials: [
        {
          platform: "x" as const,
          url: "https://x.com/dayghostservice",
          label: "DayGhost Services en X",
        },
        {
          platform: "tiktok" as const,
          url: "https://www.tiktok.com/@dayghostservice",
          label: "DayGhost Services en TikTok",
        },
        {
          platform: "instagram" as const,
          url: "https://www.instagram.com/dayghostservice",
          label: "DayGhost Services en Instagram",
        },
      ],
    },
    {
      id: "multi-llm-mcp",
      title: "multi-llm-mcp",
      role: "Creador",
      inDevelopment: false,
      highlight: "MCP · Multi-LLM",
      problem:
        "Coordinar múltiples proveedores LLM y flujos de agentes requiere herramientas fragmentadas.",
      solution:
        "multi-llm-mcp provee un servidor MCP ESM en Node.js sin dependencias que enruta múltiples proveedores y herramientas de agentes.",
      result:
        "Código abierto (MIT) en GitHub con compatibilidad MCP, ejecución paralela de agentes y recarga atómica sin sobrecarga.",
      tags: ["MCP", "Multi-LLM", "ESM", "Paralelo"],
      links: [
        {
          name: "Repositorio en GitHub",
          url: "https://github.com/arcanoix/multi-llm-mcp",
        },
      ],
    },
    {
      id: "dgbakerycake",
      title: "DGBakeryCake",
      inDevelopment: false,
      highlight: "dgbakerycake.com",
      problem:
        "Una marca de repostería artesanal necesitaba un catálogo en línea con pedidos directos por WhatsApp.",
      solution:
        "DGBakeryCake es un sitio web a medida con catálogo de productos, galería, recetario y coordinación de pedidos por WhatsApp.",
      result:
        "Publicado en dgbakerycake.com con código fuente disponible en GitHub.",
      tags: ["Next.js", "JavaScript"],
      links: [
        {
          name: "Sitio web de DGBakeryCake",
          url: "https://www.dgbakerycake.com/",
        },
        {
          name: "Repositorio en GitHub",
          url: "https://github.com/arcanoix/dgbackerycake",
        },
      ],
    },
    {
      id: "ferreapp",
      title: "Ferreapp",
      inDevelopment: true,
      highlight: "POS · Multimoneda",
      problem:
        "Un cliente del sector ferretero (confidencial) necesitaba eliminar descuadres de caja en varias monedas, controlar inventario fraccionado por metro o kilo y gestionar traslados entre sucursales.",
      solution:
        "Ferreapp es un sistema a medida de punto de venta multimoneda (USD, Bs., Zelle y COP) e inventario fraccionado con traslados entre sucursales, control por roles y bitácora de auditoría.",
      result:
        "En desarrollo activo para un cliente confidencial. Vista previa interactiva disponible.",
      tags: ["POS", "Multimoneda", "Inventario", "Multi-sucursal"],
      links: [
        {
          name: "Vista previa en vivo",
          url: "https://ferreapp-three.vercel.app/",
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
