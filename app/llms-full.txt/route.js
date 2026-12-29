import { clears, faqs as clearfocus, steps as install } from "../clearfocus/facts"
import { faqs as cricdeck, formats, steps } from "../cricdeck/facts"
import { abilities, faqs as crew } from "../crew/facts"
import { questions } from "../data/questions"
import { services } from "../data/services"
import { work } from "../data/work"
import { guideHref, guideOrder, names } from "../snapfold/facts"
import { HOME_QA as snapfold, LIMITS } from "../snapfold/guides/data"
import { siteUrl, updated } from "@/lib/site"

export const dynamic = "force-static"

const more = {
  clearfocus: [...clears.map(([n, t]) => `- ${n}: ${t}`), "", "How to install:", ...install.map(([n, t], i) => `${i + 1}. ${n}: ${t}`)],
  cricdeck: ["How to play:", ...steps.en.map(([n, t], i) => `${i + 1}. ${n}: ${t}`), "", "Formats:", ...formats.map((f) => `- ${f.name}: ${f.cards}. ${f.win}`)],
  snapfold: [...names.flatMap(([kind, list]) => [`${kind}: ${list.map(([n]) => n).join(", ")}.`, ""]), "What SnapFold cannot do:", ...LIMITS.map((l) => `- ${l}`), "", "Guides:", ...guideOrder.map((g) => `- ${g.title}: ${g.answer} ${siteUrl}${guideHref(g.slug)}`)],
  crew: abilities.map(([n, t]) => `- ${n}: ${t}`),
}
const asked = { ...questions, clearfocus, cricdeck, snapfold, crew }
const qa = (list = []) => list.flatMap(([q, a]) => [`### ${q}`, "", a, ""])

/** The whole site as plain text, for AI assistants. It is made from the same facts as the pages. */
export function GET() {
  const text = [
    "# Avinash Raj", "", `> Full-stack developer in Bihar, India. Builds web apps, Android apps, Mac apps and AI tools. Site: ${siteUrl}. Last updated: ${updated}.`, "",
    "## About", "", ...qa(questions.about),
    "## Services", "", ...services.map((s) => `- ${s.name}: ${s.line}`), "", ...qa(questions.services),
    ...work.flatMap((w) => [
      `## ${w.name}`, "", w.line, "", `Page: ${siteUrl}${w.href}`, ...(w.url ? [`Link: ${w.url.split("&utm")[0]}`] : []), "",
      ...(more[w.id] ? [...more[w.id], ""] : w.what ? [...w.what.slice(1).map((t) => `- ${t}`), ""] : []),
      ...qa(asked[w.id]),
    ]),
  ].join("\n").replace(/\n{3,}/g, "\n\n")
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } })
}
