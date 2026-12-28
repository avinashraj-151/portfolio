import { needs, releaseNotes, releasedAt, version, zip, zipFile, zipSha256, zipSize } from "../facts"
import { siteUrl } from "@/lib/site"

export const dynamic = "force-static"

/** Public update manifest polled by ClearFocus every 12 hours (plain GET, zero user data). */
export function GET() {
  const downloadUrl = zip.startsWith("http") ? zip : `${siteUrl}${zip}`
  const payload = {
    name: "ClearFocus",
    version,
    releasedAt,
    minChromeVersion: "128.0",
    requires: needs,
    zipFile,
    zipSize,
    sha256: zipSha256,
    downloadUrl,
    pageUrl: `${siteUrl}/clearfocus#install`,
    notes: releaseNotes,
  }

  return new Response(`${JSON.stringify(payload, null, 2)}\n`, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300",
      "Access-Control-Allow-Origin": "*",
      "X-Content-Type-Options": "nosniff",
    },
  })
}
