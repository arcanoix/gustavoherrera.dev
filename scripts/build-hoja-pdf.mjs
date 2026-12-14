import { createRequire } from "node:module"
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { marked } from "marked"

const require = createRequire(import.meta.url)
const pdfmake = require("pdfmake")
const Roboto = require("pdfmake/fonts/Roboto")

pdfmake.addFonts(Roboto)
pdfmake.setLocalAccessPolicy((file) =>
  String(file).includes(`${path.sep}pdfmake${path.sep}fonts${path.sep}`)
)
pdfmake.setUrlAccessPolicy(() => false)

const root = path.resolve(import.meta.dirname, "..")
const source = path.join(
  root,
  "src/content/recursos/es/hoja-de-diagnostico.mdx"
)
const raw = readFileSync(source, "utf8")
const split = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
if (!split) throw new Error("La hoja de diagnóstico no tiene frontmatter")
const frontmatter = split[1]
const body = split[2]

function quoted(key) {
  const match = frontmatter.match(new RegExp(`^${key}:\\s*"(.*)"\\s*$`, "m"))
  if (!match) throw new Error(`Falta ${key} en la hoja de diagnóstico`)
  return match[1]
}

function literal(key) {
  const match = frontmatter.match(
    new RegExp(`^${key}:\\s*\\|\\n([\\s\\S]*?)(?=\\n[A-Za-z]|$)`, "m")
  )
  if (!match) return ""
  return match[1]
    .split("\n")
    .map((line) => line.replace(/^ {2}/, ""))
    .join("\n")
    .trim()
}

function inlines(tokens) {
  if (!tokens?.length) return []
  const out = []
  for (const token of tokens) {
    if (token.type === "strong" || token.type === "em") {
      const mark = token.type === "strong" ? "bold" : "italics"
      for (const piece of inlines(token.tokens)) {
        if (piece && typeof piece === "object") out.push({ ...piece, [mark]: true })
        else out.push({ text: String(piece), [mark]: true })
      }
    } else if (token.type === "link") {
      out.push({
        text: inlines(token.tokens),
        link: token.href,
        color: "#5b21b6",
        decoration: "underline",
      })
    } else if (token.type === "br") {
      out.push({ text: "\n" })
    } else if (
      token.tokens?.length &&
      token.type !== "text" &&
      token.type !== "escape"
    ) {
      out.push(...inlines(token.tokens))
    } else if (token.tokens?.length) {
      out.push(...inlines(token.tokens))
    } else if (token.text) {
      out.push({ text: token.text })
    }
  }
  return out
}

function blocks(tokens) {
  const out = []
  for (const token of tokens) {
    if (token.type === "space") continue
    if (token.type === "heading") {
      const level = Math.min(token.depth, 3)
      out.push({ text: inlines(token.tokens), style: `h${level}` })
    } else if (token.type === "paragraph" || token.type === "text") {
      const pieces = token.tokens ? inlines(token.tokens) : [{ text: token.text }]
      out.push({
        text: tightenPunctuation(pieces),
        margin: [0, 0, 0, 8],
      })
    } else if (token.type === "list") {
      const items = token.items.map((item) => {
        const inner = blocks(item.tokens)
        if (
          inner.length === 1 &&
          inner[0].text &&
          !inner[0].ul &&
          !inner[0].ol &&
          !inner[0].table
        ) {
          return { text: inner[0].text }
        }
        return { stack: inner }
      })
      out.push({
        [token.ordered ? "ol" : "ul"]: items,
        margin: [0, 0, 0, 8],
      })
    } else if (token.type === "table") {
      const header = token.header.map((cell) => ({
        text: inlines(cell.tokens),
        bold: true,
        fontSize: 8,
      }))
      const rows = token.rows.map((row) =>
        row.map((cell) => ({ text: inlines(cell.tokens), fontSize: 8 }))
      )
      out.push({
        table: {
          headerRows: 1,
          widths: header.map(() => "*"),
          body: [header, ...rows],
        },
        layout: "lightHorizontalLines",
        margin: [0, 4, 0, 12],
      })
    } else if (token.type === "blockquote") {
      out.push({ stack: blocks(token.tokens), margin: [8, 0, 0, 8] })
    } else if (token.type === "code") {
      out.push({ text: token.text, fontSize: 9, margin: [0, 0, 0, 8] })
    }
  }
  return out
}

function endsWithTerminal(piece) {
  if (!piece) return false
  if (typeof piece.text === "string") return /[?!¿¡.]$/.test(piece.text.trimEnd())
  if (Array.isArray(piece.text)) return endsWithTerminal(piece.text.at(-1))
  return false
}

function tightenPunctuation(pieces) {
  const out = []
  for (const piece of pieces) {
    const prev = out.at(-1)
    if (
      piece &&
      typeof piece.text === "string" &&
      piece.text.startsWith(".") &&
      endsWithTerminal(prev)
    ) {
      const rest = piece.text.replace(/^\.+/, "")
      if (rest) out.push({ ...piece, text: rest })
      continue
    }
    out.push(piece)
  }
  return out
}

function keepWithNext(items) {
  const out = []
  for (let index = 0; index < items.length; index++) {
    const block = items[index]
    const next = items[index + 1]
    if (block?.style && String(block.style).startsWith("h") && next) {
      const group = [block, next]
      let consumed = 1
      const following = items[index + 2]
      if (
        next.text &&
        !next.table &&
        !next.ul &&
        !next.ol &&
        following?.style &&
        String(following.style).startsWith("h") &&
        items[index + 3]
      ) {
        group.push(following, items[index + 3])
        consumed = 3
      }
      out.push({ stack: group, unbreakable: true })
      index += consumed
      continue
    }
    out.push(block)
  }
  return out
}

const title = quoted("title")
const brief = literal("enBreve")
const doc = pdfmake.createPdf({
  info: { title, author: "Gustavo Herrera" },
  pageSize: "A4",
  pageOrientation: "landscape",
  pageMargins: [36, 44, 36, 44],
  defaultStyle: { font: "Roboto", fontSize: 10, lineHeight: 1.25 },
  styles: {
    h1: { fontSize: 18, bold: true, margin: [0, 0, 0, 10] },
    h2: { fontSize: 14, bold: true, margin: [0, 14, 0, 6] },
    h3: { fontSize: 12, bold: true, margin: [0, 10, 0, 4] },
  },
  footer: (current, count) => ({
    text: `${current} / ${count}`,
    alignment: "right",
    fontSize: 8,
    margin: [0, 10, 36, 0],
  }),
  content: [
    { text: title, style: "h1" },
    { text: "En breve", style: "h2" },
    { text: brief, margin: [0, 0, 0, 8] },
    ...keepWithNext(blocks(marked.lexer(body))),
  ],
})

const output = path.join(root, "public/recursos/hoja-de-diagnostico.pdf")
mkdirSync(path.dirname(output), { recursive: true })
const buffer = Buffer.from(await doc.getBuffer())
const stableDate = Buffer.from("D:20261214120000Z")
let cursor = 0
while (cursor < buffer.length) {
  const found = buffer.indexOf("D:20", cursor)
  if (found === -1 || found + stableDate.length > buffer.length) break
  const slice = buffer.subarray(found, found + stableDate.length).toString("latin1")
  if (/^D:20\d{12}Z$/.test(slice)) buffer.set(stableDate, found)
  cursor = found + stableDate.length
}
const stableId = Buffer.from(
  "/ID [<e1a0deca0f1a0deca0f1a0deca0f1a0d> <e1a0deca0f1a0deca0f1a0deca0f1a0d>]"
)
const idAt = buffer.lastIndexOf("/ID [")
if (idAt !== -1) {
  const idEnd = buffer.indexOf("]", idAt)
  const current = buffer.subarray(idAt, idEnd + 1)
  if (current.length === stableId.length) buffer.set(stableId, idAt)
}
writeFileSync(output, buffer)
console.log(`PDF ${buffer.length} bytes -> ${output}`)
