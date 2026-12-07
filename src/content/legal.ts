export const legalPaths = {
  privacy: { es: "/privacidad", en: "/en/privacy" },
  terms: { es: "/terminos", en: "/en/terms" },
} as const

const providers = [
  {
    label: "WhatsApp",
    href: "https://www.whatsapp.com/legal/privacy-policy",
  },
  {
    label: "Meta",
    href: "https://www.facebook.com/privacy/policy/",
  },
  {
    label: "Google",
    href: "https://policies.google.com/privacy",
  },
  {
    label: "Vercel",
    href: "https://vercel.com/legal/privacy-policy",
  },
] as const

const gaOptOut = "https://tools.google.com/dlpage/gaoptout"

type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "links"; items: { label: string; href: string }[] }

export interface LegalSection {
  id?: string
  heading: string
  blocks: Block[]
}

export interface LegalDocument {
  title: string
  description: string
  heading: string
  notice: string
  updatedLabel: string
  updated: string
  sections: LegalSection[]
}

export function privacyDocument(
  lang: "en" | "es",
  email: string
): LegalDocument {
  if (lang === "es") {
    return {
      title: "Política de privacidad | Gustavo Herrera",
      description:
        "Cómo Gustavo Herrera trata los mensajes de WhatsApp, las visitas al sitio y los datos que pidas corregir o eliminar.",
      heading: "Política de privacidad",
      notice:
        "Este texto es una plantilla general, escrita en lenguaje claro. No es asesoría legal.",
      updatedLabel: "Última actualización",
      updated: "7 de diciembre de 2026",
      sections: [
        {
          heading: "Responsable",
          blocks: [
            {
              type: "p",
              text: "El responsable de este sitio y del número de WhatsApp Business que aparece aquí es Gustavo Herrera, en Venezuela.",
            },
            {
              type: "p",
              text: "Para privacidad, corrección o eliminación de datos, escribe a {{email}}.",
            },
          ],
        },
        {
          heading: "Datos que se recogen",
          blocks: [
            {
              type: "p",
              text: "Si escribes al número de WhatsApp Business del sitio, recibimos lo que WhatsApp nos muestra de esa conversación: el mensaje, el nombre que aparezca y el número de teléfono.",
            },
            {
              type: "p",
              text: "El sitio carga Google Analytics (el identificador del código es G-BXJYXSB1XD). Registra visitas: páginas vistas y datos técnicos como el tipo de navegador y de dispositivo. Usa cookies cuyos nombres empiezan por _ga, en concreto _ga y _ga_BXJYXSB1XD.",
            },
            {
              type: "p",
              text: "El sitio también carga Vercel Speed Insights para medir la velocidad de carga de las páginas. En el paquete incluido en este repositorio no hay código que guarde una cookie propia. Esas mediciones se envían a Vercel.",
            },
            {
              type: "p",
              text: "La preferencia de tema claro u oscuro se guarda en el almacenamiento local del navegador (localStorage), con la clave theme. No es una cookie.",
            },
          ],
        },
        {
          heading: "Para qué los usamos",
          blocks: [
            {
              type: "p",
              text: "Usamos los mensajes y los datos de contacto para responder consultas, preparar propuestas y prestar los servicios que acordemos.",
            },
            {
              type: "p",
              text: "Usamos las visitas y la velocidad de carga para entender si el sitio funciona y cómo se usa. No armamos un perfil para vender publicidad.",
            },
          ],
        },
        {
          heading: "Venta de datos",
          blocks: [
            {
              type: "p",
              text: "No vendemos datos. No los intercambiamos por dinero ni los cedemos para publicidad de terceros.",
            },
          ],
        },
        {
          heading: "Proveedores",
          blocks: [
            {
              type: "p",
              text: "Estos servicios procesan datos al usar el sitio o WhatsApp. Cada uno publica su propia política:",
            },
            { type: "links", items: [...providers] },
          ],
        },
        {
          heading: "Cuánto tiempo los guardamos",
          blocks: [
            {
              type: "p",
              text: "Guardamos los mensajes y los datos de contacto el tiempo que haga falta para responderte, preparar una propuesta o hacer el trabajo. No publicamos un número fijo de días: depende de la conversación y de si hay un trabajo en curso.",
            },
            {
              type: "p",
              text: "Google y Vercel guardan los datos de visita y de rendimiento según sus propias políticas, enlazadas arriba.",
            },
          ],
        },
        {
          heading: "Tus derechos",
          blocks: [
            {
              type: "p",
              text: "Puedes pedir acceso a los datos que guardemos sobre ti, una rectificación si algo está mal, o la eliminación. Escríbelo a {{email}}. Para borrar datos, sigue también los pasos de la sección siguiente.",
            },
          ],
        },
        {
          id: "eliminacion-de-datos",
          heading: "Eliminación de datos",
          blocks: [
            {
              type: "p",
              text: "Esta es la vía para pedir que eliminemos datos ligados a una conversación de WhatsApp o a un correo.",
            },
            {
              type: "ol",
              items: [
                "Escribe a {{email}} desde el correo en el que quieras recibir la respuesta. En el asunto indica que pides eliminar tus datos.",
                "Incluye el número de WhatsApp desde el que escribiste y el nombre que usaste, si lo diste, para poder encontrar la conversación.",
                "Eliminamos los mensajes y los datos de contacto que todavía conservemos de esa conversación. Si hay un trabajo en curso que pediste, te diremos qué dato sigue haciendo falta para terminarlo.",
                "WhatsApp y Meta guardan los mensajes en su propio servicio. En tu teléfono puedes borrar el chat con este número. Para lo que Meta conserve, sigue los pasos de su política de privacidad, enlazada en Proveedores.",
                "No prometemos un plazo en días. Respondemos cuando hayamos localizado y borrado lo que guardemos de esa solicitud.",
              ],
            },
          ],
        },
        {
          heading: "Cookies y medición de visitas",
          blocks: [
            {
              type: "p",
              text: "Las cookies de este sitio son las de Google Analytics: _ga y _ga_BXJYXSB1XD. Sirven para distinguir visitas y ver qué páginas se abren. El tema visual no usa cookie.",
            },
            {
              type: "p",
              text: "Puedes dejar de aceptarlas de estas maneras:",
            },
            {
              type: "ul",
              items: [
                "En la configuración de tu navegador, bloquea o borra las cookies. Si bloqueas todas, algunas páginas de otros sitios pueden dejar de recordar tu sesión.",
                "Instala el complemento de inhabilitación de Google Analytics.",
                "Usa un bloqueador de contenido que impida cargar Google Analytics.",
              ],
            },
            {
              type: "links",
              items: [
                {
                  label: "Complemento de inhabilitación de Google Analytics",
                  href: gaOptOut,
                },
              ],
            },
          ],
        },
      ],
    }
  }

  return {
    title: "Privacy policy | Gustavo Herrera",
    description:
      "How Gustavo Herrera handles WhatsApp messages, visits to this site, and requests to correct or delete data.",
    heading: "Privacy policy",
    notice:
      "This text is a general template, written in plain language. It is not legal advice.",
    updatedLabel: "Last updated",
    updated: "7 December 2026",
    sections: [
      {
        heading: "Who is responsible",
        blocks: [
          {
            type: "p",
            text: "Gustavo Herrera, in Venezuela, is responsible for this site and for the WhatsApp Business number shown on it.",
          },
          {
            type: "p",
            text: "For privacy questions, corrections, or deletion, email {{email}}.",
          },
        ],
      },
      {
        heading: "Data we collect",
        blocks: [
          {
            type: "p",
            text: "If you message the WhatsApp Business number on this site, we receive what WhatsApp shows us for that chat: the message, the name that appears, and the phone number.",
          },
          {
            type: "p",
            text: "The site loads Google Analytics (the identifier in the code is G-BXJYXSB1XD). It records visits: pages viewed and technical data such as browser and device type. It uses cookies whose names start with _ga, specifically _ga and _ga_BXJYXSB1XD.",
          },
          {
            type: "p",
            text: "The site also loads Vercel Speed Insights to measure how fast pages load. The package included in this repository does not contain code that sets its own cookie. Those measurements are sent to Vercel.",
          },
          {
            type: "p",
            text: "The light or dark theme preference is stored in the browser's local storage (localStorage), under the key theme. That is not a cookie.",
          },
        ],
      },
      {
        heading: "Why we use it",
        blocks: [
          {
            type: "p",
            text: "We use messages and contact details to answer inquiries, prepare proposals, and provide the services we agree on.",
          },
          {
            type: "p",
            text: "We use visit and loading-speed data to see whether the site works and how it is used. We do not build a profile in order to sell advertising.",
          },
        ],
      },
      {
        heading: "Sale of data",
        blocks: [
          {
            type: "p",
            text: "We do not sell data. We do not trade it for money or hand it over for someone else's advertising.",
          },
        ],
      },
      {
        heading: "Providers",
        blocks: [
          {
            type: "p",
            text: "These services process data when you use the site or WhatsApp. Each one publishes its own policy:",
          },
          { type: "links", items: [...providers] },
        ],
      },
      {
        heading: "How long we keep it",
        blocks: [
          {
            type: "p",
            text: "We keep messages and contact details for as long as we need them to reply, prepare a proposal, or do the work. We do not publish a fixed number of days, because it depends on the conversation and on whether work is still in progress.",
          },
          {
            type: "p",
            text: "Google and Vercel keep visit and performance data under their own policies, linked above.",
          },
        ],
      },
      {
        heading: "Your requests",
        blocks: [
          {
            type: "p",
            text: "You can ask for access to the data we still hold about you, a correction if something is wrong, or deletion. Email {{email}}. To delete data, also follow the steps in the next section.",
          },
        ],
      },
      {
        id: "data-deletion",
        heading: "Data deletion",
        blocks: [
          {
            type: "p",
            text: "This is how to ask us to delete data tied to a WhatsApp conversation or an email.",
          },
          {
            type: "ol",
            items: [
              "Email {{email}} from the address where you want the reply. Put in the subject that you are asking to delete your data.",
              "Include the WhatsApp number you wrote from, and the name you used if you shared one, so we can find the conversation.",
              "We delete the messages and contact details we still keep from that conversation. If you asked for work that is still in progress, we will tell you which detail we still need in order to finish it.",
              "WhatsApp and Meta store messages in their own service. On your phone you can delete the chat with this number. For what Meta keeps, follow the steps in their privacy policy, linked under Providers.",
              "We do not promise a number of days. We reply once we have found and deleted what we store for that request.",
            ],
          },
        ],
      },
      {
        heading: "Cookies and visit measurement",
        blocks: [
          {
            type: "p",
            text: "The cookies on this site are the Google Analytics ones: _ga and _ga_BXJYXSB1XD. They distinguish visits and show which pages are opened. The visual theme does not use a cookie.",
          },
          {
            type: "p",
            text: "You can stop them in these ways:",
          },
          {
            type: "ul",
            items: [
              "In your browser settings, block or delete cookies. Blocking all cookies can stop other sites from remembering your session.",
              "Install the Google Analytics opt-out add-on.",
              "Use a content blocker that stops Google Analytics from loading.",
            ],
          },
          {
            type: "links",
            items: [
              {
                label: "Google Analytics opt-out add-on",
                href: gaOptOut,
              },
            ],
          },
        ],
      },
    ],
  }
}

export function termsDocument(lang: "en" | "es", email: string): LegalDocument {
  if (lang === "es") {
    return {
      title: "Términos | Gustavo Herrera",
      description:
        "Qué significa usar este sitio y cuándo una conversación pasa a ser un trabajo acordado.",
      heading: "Términos",
      notice:
        "Este texto es una plantilla general, escrita en lenguaje claro. No es asesoría legal.",
      updatedLabel: "Última actualización",
      updated: "7 de diciembre de 2026",
      sections: [
        {
          heading: "Este sitio",
          blocks: [
            {
              type: "p",
              text: "Este sitio presenta la práctica de Gustavo Herrera: automatizaciones, desarrollo de software e integración de sistemas. Leer estas páginas no crea un contrato.",
            },
          ],
        },
        {
          heading: "Cuándo hay un trabajo",
          blocks: [
            {
              type: "p",
              text: "Escribir por WhatsApp o por correo es una consulta. Hay un trabajo solo cuando las dos partes acuerdan qué se va a hacer. Hasta entonces, los mensajes no son un encargo.",
            },
            {
              type: "p",
              text: "Esta página no promete un resultado de negocio concreto. Si nos comprometemos a un resultado, queda escrito en la propuesta de ese trabajo.",
            },
          ],
        },
        {
          heading: "Otros servicios",
          blocks: [
            {
              type: "p",
              text: "El sitio enlaza con WhatsApp, Google y Vercel. El uso de esos servicios sigue las condiciones que cada uno publica.",
            },
          ],
        },
        {
          heading: "Contacto",
          blocks: [
            {
              type: "p",
              text: "Si algo de este texto o del sitio está mal, escribe a {{email}}.",
            },
          ],
        },
      ],
    }
  }

  return {
    title: "Terms | Gustavo Herrera",
    description:
      "What it means to use this site, and when a conversation becomes agreed work.",
    heading: "Terms",
    notice:
      "This text is a general template, written in plain language. It is not legal advice.",
    updatedLabel: "Last updated",
    updated: "7 December 2026",
    sections: [
      {
        heading: "This site",
        blocks: [
          {
            type: "p",
            text: "This site presents Gustavo Herrera's practice: automation, software development, and systems integration. Reading these pages does not create a contract.",
          },
        ],
      },
      {
        heading: "When work starts",
        blocks: [
          {
            type: "p",
            text: "A WhatsApp or email message is an inquiry. There is a piece of work only when both sides agree on what will be done. Until then, messages are not an assignment.",
          },
          {
            type: "p",
            text: "This page does not promise a specific business result. If we commit to a result, it is written in the proposal for that work.",
          },
        ],
      },
      {
        heading: "Other services",
        blocks: [
          {
            type: "p",
            text: "The site links to WhatsApp, Google, and Vercel. Use of those services follows the terms each of them publishes.",
          },
        ],
      },
      {
        heading: "Contact",
        blocks: [
          {
            type: "p",
            text: "If something in this text or on the site is wrong, email {{email}}.",
          },
        ],
      },
    ],
  }
}
