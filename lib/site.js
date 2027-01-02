export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://www.avinashraj.in")
).replace(/\/$/, "")

export const email = "avinashrajraj628@gmail.com"

export const links = {
  GitHub: "https://github.com/avinashraj-151",
  LinkedIn: "https://www.linkedin.com/in/avinashraj1/",
  X: "https://x.com/avinashraj61815",
}

/* The size of each share picture, so that link previews show at once. */
const SIZES = { "/share.png": [1200, 630], "/crew/share.jpg": [1200, 630], "/clearfocus/share.jpg": [1200, 630], "/cricdeck/share.jpg": [1024, 500], "/hopto13/share.jpg": [1200, 630], "/snapfold/share-graphic.png": [1024, 500] }

/** Title, description, canonical and share card for one page. */
export function pageMeta({ title, description, path, image = "/share.png", type = "website" }) {
  const images = [{ url: image, ...(SIZES[image] ? { width: SIZES[image][0], height: SIZES[image][1] } : {}), alt: title }]
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type, locale: "en_IN", siteName: "Avinash Raj", url: path, title, description, images },
    twitter: { card: "summary_large_image", creator: "@avinashraj61815", title, description, images: [image] },
  }
}

const personId = `${siteUrl}/#person`

export const person = {
  "@type": "Person",
  "@id": personId,
  name: "Avinash Raj",
  url: siteUrl,
  image: `${siteUrl}/myimage.png`,
  email: `mailto:${email}`,
  jobTitle: "Full-stack developer",
  address: { "@type": "PostalAddress", addressRegion: "Bihar", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Lovely Professional University" },
  knowsAbout: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "MongoDB", "Supabase", "Android apps", "AI tools"],
  sameAs: [
    ...Object.values(links),
    "https://leetcode.com/u/avinashrajraj628/",
    "https://www.codechef.com/users/avinashraj1234",
    "https://www.geeksforgeeks.org/profile/avinashrajraj628",
    "https://www.hackerrank.com/profile/Avinashrajraj628",
  ],
}

/** The day the site was last changed, for search engines. */
export const updated = "2026-12-28"

/** Questions and answers as structured data. The same text must be visible on the page. */
export const faqNode = (path, list) => ({ "@type": "FAQPage", "@id": `${siteUrl}${path}#faq`, mainEntity: list.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) })

/** Structured data for one page: the page itself, its breadcrumb, and anything extra. */
export function pageGraph({ title, description, path, name, type = "WebPage", about = false, extra = [], trail = [], modified = updated }) {
  const url = path === "/" ? siteUrl : `${siteUrl}${path}`
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": type, "@id": `${url}#page`, url, name: title, description, isPartOf: { "@id": `${siteUrl}/#website` }, inLanguage: "en", dateModified: modified, ...(about ? { mainEntity: { "@id": personId } } : {}) },
      ...(path === "/" ? [] : [{
        "@type": "BreadcrumbList",
        itemListElement: [["Home", siteUrl], ...trail.map(([n, p]) => [n, `${siteUrl}${p}`]), [name, url]].map(([n, item], i) => ({ "@type": "ListItem", position: i + 1, name: n, item })),
      }]),
      ...extra,
    ],
  }
}

export const byPerson = { "@id": personId }
