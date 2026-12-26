/*
 * Cleans up the HTML that the writing editor saves. Pressing Enter twice there leaves an empty line
 * in the text, and pasted words bring their own fonts and colours. Readers get plain paragraphs instead:
 * no empty lines, no pasted styling, and the spacing is left to the stylesheet.
 */
const WRAPPERS = new Set(["div", "p", "section", "article", "main", "header", "footer"])
const SOLID = new Set(["h1", "h2", "h3", "h4", "h5", "h6", "ul", "ol", "blockquote", "pre", "table", "figure"])
const VOID = new Set(["br", "img", "hr", "wbr", "input"])
const PLAIN = new Set(["span", "font"])
const EMPTY = /^(?:<(?!img\b)[^>]*>|&nbsp;|&#160;|&#8203;|[\s\u00a0\u200b\ufeff])*$/i

const open = (name, attrs) => `<${name}${attrs.replace(/\s(?:style|class|color|face|size|dir|align|on\w+|data-[\w-]+)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "").replace(/\s+\/?$/, "")}>`

export function tidy(html) {
  const out = []
  let line = "" // the paragraph being collected
  let inline = [] // bold, links and so on that are still open
  let solid = "", name = "", depth = 0 // a heading, list or quote, passed through whole

  const flush = () => {
    const body = line.replace(/^(?:\s|<br>)+|(?:\s|<br>)+$/g, "")
    if (!EMPTY.test(body)) out.push(`<p>${body}${inline.map((t) => `</${t.name}>`).reverse().join("")}</p>`)
    line = inline.map((t) => t.tag).join("")
  }

  const source = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, "")
  for (const [token] of source.matchAll(/<\/?[a-z][^>]*>|[^<]+|</gi)) {
    const tag = token.match(/^<(\/?)([a-z][\w-]*)([^>]*)>$/i)
    const kind = tag?.[2].toLowerCase()
    const closing = Boolean(tag?.[1])

    if (solid) {
      if (!tag) solid += name === "pre" ? token : token.replace(/(?:&nbsp;|\s)+/g, " ")
      else if (!PLAIN.has(kind)) solid += closing ? `</${kind}>` : open(kind, tag[3])
      if (kind === name) depth += closing ? -1 : 1
      if (depth === 0) {
        if (!EMPTY.test(solid)) out.push(solid)
        solid = ""
      }
    } else if (!tag) line += token.replace(/(?:&nbsp;|\s)+/g, " ")
    else if (SOLID.has(kind)) {
      flush()
      if (!closing) [solid, name, depth] = [open(kind, tag[3]), kind, 1]
    } else if (WRAPPERS.has(kind)) flush()
    else if (kind === "br") {
      if (/<br>\s*$/.test(line)) flush() // two in a row start a new paragraph
      else line += "<br>"
    } else if (kind === "hr") { flush(); out.push("<hr>") }
    else if (PLAIN.has(kind)) continue
    else if (VOID.has(kind)) line += open(kind, tag[3])
    else if (closing) {
      if (!inline.some((t) => t.name === kind)) continue
      while (inline.length) { const t = inline.pop(); line += `</${t.name}>`; if (t.name === kind) break }
    } else {
      const t = { name: kind, tag: open(kind, tag[3]) }
      inline.push(t)
      line += t.tag
    }
  }
  if (solid && !EMPTY.test(solid)) out.push(`${solid}</${name}>`)
  flush()
  return out.join("")
}
