import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import localFont from "next/font/local";
import SiteShell from "./components/SiteShell";
import JsonLd from "./components/site/JsonLd";
import { pageMeta, person, siteUrl } from "@/lib/site";
import "./globals.css";
import "./site.css";

/* Geist and Playfair are used by the story editor and the SnapFold page only, so they are not preloaded. */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  preload: false,
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
});

const anek = localFont({
  src: "./fonts/Anek.woff2",
  weight: "100 800",
  variable: "--font-anek",
  /* preloaded, so the wait is short, and the headline never changes shape on screen */
  display: "block",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

/* Only the rupee sign, which the main file leaves out. */
const rupee = localFont({
  src: "./fonts/Anek-Rupee.woff2",
  weight: "100 800",
  variable: "--font-rupee",
  display: "swap",
  preload: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});

const title = "Avinash Raj, full-stack developer: apps, games and AI tools";
const description =
  "Avinash Raj is a full-stack developer in Bihar, India. He builds web apps, Android apps and AI tools, including GateExam and SnapFold. Available for projects.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Avinash Raj",
  ...pageMeta({ title, description, path: "/" }),
  title: { default: title, template: "%s | Avinash Raj" },
  alternates: undefined,
  authors: [{ name: "Avinash Raj", url: siteUrl }],
  creator: "Avinash Raj",
  publisher: "Avinash Raj",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFC22E",
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: "Avinash Raj", inLanguage: "en", publisher: { "@id": person["@id"] } },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${anek.variable} ${rupee.variable} ${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased`}
    >
      {/* Browser extensions may inject attributes into body before hydration. */}
      <body suppressHydrationWarning className="bg-white font-sans text-neutral-950">
        <JsonLd data={siteJsonLd} />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
