/* Everything the SnapFold pages say about the app, in one place. The guides, questions and limits are in guides/data.js. */
import { pageMeta } from "@/lib/site"
import { GUIDES } from "./guides/data"

export const app = "https://play.google.com/store/apps/details?id=com.snapfold.app"
export const store = `${app}&utm_source=avinashraj.in&utm_medium=website&utm_campaign=snapfold_page`

/** The day these pages last changed, for the sitemap and search engines. */
export const changed = "2026-12-29"

/** Title, description and share picture. The canonical address is always the real site, also on a preview link. */
export function snapMeta(page) {
  const meta = pageMeta({ ...page, image: "/snapfold/share-graphic.png" })
  return { ...meta, alternates: { canonical: `https://www.avinashraj.in${page.path}` }, icons: { icon: "/snapfold/app-icon.png", apple: "/snapfold/app-icon.png" } }
}

export const GUIDE_COUNT = GUIDES.length
const first = ["compress-photo-to-50kb", "signature-for-online-form"]
export const guide = (slug) => GUIDES.find((g) => g.slug === slug)
export const guideOrder = [...first.map(guide), ...GUIDES.filter((g) => !first.includes(g.slug))]
export const guideHref = (slug) => `/snapfold/guides/${slug}`

/* shot: a phone cut out of the store pictures. w: its width, all are 1548 high. */
export const shots = {
  home: { src: "/snapfold/app-home.webp", w: 844, alt: "The SnapFold Home screen with tools to convert images, Word, Excel and PowerPoint to PDF, compress and protect" },
  photo: { src: "/snapfold/app-compress-photo.webp", w: 1080, alt: "Image Compressor making a photo of a mark sheet smaller, from 755 KB to 49 KB, for a 50 KB limit" },
  images: { src: "/snapfold/app-images-to-pdf.webp", w: 844, alt: "Images to PDF with four photos of notes and a receipt in order, ready to become one PDF" },
  compress: { src: "/snapfold/app-compress-pdf.webp", w: 1080, alt: "Compress PDF showing a file made 90% smaller, from 3.2 MB to 316 KB" },
  edit: { src: "/snapfold/app-edit-pdf.webp", w: 844, alt: "PDF Editor with a line highlighted and new text added to an invoice" },
  sign: { src: "/snapfold/app-sign-pdf.webp", w: 1080, alt: "Sign PDF with a finger-drawn signature being placed on a rental agreement" },
  office: { src: "/snapfold/app-word-to-pdf.webp", w: 1080, alt: "Word to PDF finished, with buttons to view, share or save the new PDF" },
  clear: { src: "/snapfold/app-background-blur.webp", w: 1080, alt: "A logo with its plain background removed, and a parcel label with the name and address hidden" },
}

export const jobs = [
  { shot: "images", wide: true, title: "Turn photos into one PDF", text: "Choose photos or take new ones. Crop, turn and reorder each page, then make one PDF.", more: ["images-to-pdf"] },
  { shot: "compress", dark: true, title: "Make a PDF smaller", text: "Choose one of three levels and see the new size before you save.", more: ["compress-pdf"] },
  { shot: "edit", dark: true, title: "Edit a PDF", text: "Add text, photos and drawings, highlight a line, or change words on the page.", more: ["edit-pdf"] },
  { shot: "sign", wide: true, title: "Sign a PDF with your finger", text: "Draw your signature and drag it into place. It is kept on the phone for next time.", more: ["sign-pdf"] },
  { shot: "office", wide: true, title: "Word, Excel and PowerPoint to PDF", text: "Open a .docx, .xlsx, .csv or .pptx file and save it as a PDF. It is converted on the phone.", more: ["word-to-pdf", "excel-to-pdf", "powerpoint-to-pdf"] },
  { shot: "clear", dark: true, title: "Clear a plain background. Hide private details.", text: "Take the white away from a logo or signature. Cover a name, address or number plate before you share.", more: ["remove-background", "blur-photo"] },
]

/* The 38 tools by the names they have in the app, with the guide for each one that has a guide. */
export const names = [
  ["PDF tools", [["Images to PDF", "images-to-pdf"], ["Word to PDF", "word-to-pdf"], ["Excel to PDF", "excel-to-pdf"], ["PowerPoint to PDF", "powerpoint-to-pdf"], ["Compress PDF", "compress-pdf"], ["Protect PDF", "protect-pdf"], ["Unlock PDF", "unlock-pdf"], ["PDF to Images", "pdf-to-images"], ["PDF Viewer"], ["PDF Editor", "edit-pdf"], ["PDF Annotator"], ["Sign PDF", "sign-pdf"], ["Add Watermark"], ["Add Page Numbers"], ["Merge PDF", "merge-pdf"], ["Split PDF", "split-pdf"], ["Extract Pages"], ["Rotate Pages"], ["Crop PDF"], ["Pages per Sheet"]]],
  ["Image tools", [["Photo Editor"], ["Image Cropper"], ["Image Rotator"], ["Circle Crop"], ["Blur & Redact", "blur-photo"], ["Add Text to Image"], ["Image Watermark"], ["Remove Solid Background", "remove-background"], ["Image Compressor", "compress-image"], ["Image Resizer", "resize-image"], ["Image Converter"], ["HEIC to JPG", "heic-to-jpg"], ["Remove Metadata", "remove-photo-metadata"], ["Stitch Screenshots", "stitch-screenshots"], ["Image Combiner"], ["Batch Compressor"], ["Batch Converter"], ["Batch Resize"]]],
]

/** The app icon that belongs to a guide. */
const byGuide = Object.fromEntries(names.flatMap(([, list]) => list.filter(([, g]) => g).map(([n, g]) => [g, n])))
export const guideIcon = (slug) => byGuide[slug] || (slug === "signature-for-online-form" ? "Image Cropper" : "Image Compressor")

/** Keeps a number and its unit on one line. */
export const tie = (text) => text.replace(/(\d) (KB|MB|DPI)\b/g, "$1\u00a0$2")
