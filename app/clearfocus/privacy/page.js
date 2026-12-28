import Link from "next/link"
import { email, pageMeta } from "@/lib/site"
import { source, version, zip, zipFile } from "../facts"
import Shell from "../Shell"
import s from "../clearfocus.module.css"

export const metadata = {
  ...pageMeta({ title: "ClearFocus privacy and licence", description: "What ClearFocus stores, which Chrome permissions it uses and why, and its open-source GPLv3 licence. Nothing about your browsing is sent to its maker.", path: "/clearfocus/privacy", image: "/clearfocus/share.jpg" }),
  icons: { icon: "/clearfocus/icon.png", apple: "/clearfocus/icon.png" },
}
export const viewport = { themeColor: "#ffffff" }

export default function ClearFocusPrivacy() {
  return (
    <Shell>
      <article id="main" className={s.policy}>
        <h1>Privacy and licence</h1>
        <p>For ClearFocus version {version}. Last updated 29 December 2026.</p>
        <p className={s.lead}>ClearFocus works on your computer. It does not collect your browsing history or personal details, and it sends nothing about you to its maker.</p>

        <h2>What stays on your computer</h2>
        <ul>
          <li>Your settings, including the names of any sites where you changed the strength.</li>
          <li>Seven days of counts: how many feed ads, sponsored reels and video ad breaks were hidden. These are numbers only, with no web addresses. Private windows are not counted.</li>
          <li>While a site is paused: its name, its earlier strength and the time the pause ends. This is removed when the pause is over.</li>
          <li>If you dismiss an update notice with &ldquo;Remind me later&rdquo;, only the version number and 3-day snooze deadline are stored locally.</li>
        </ul>
        <p>Removing ClearFocus from Chrome removes all of this.</p>

        <h2>When something can leave your computer</h2>
        <ul>
          <li>Every 12 hours, ClearFocus makes a plain <code>GET</code> request (with cookies omitted and zero personal or browsing data sent) to <code>https://www.avinashraj.in/clearfocus/latest.json</code> to check whether a newer ClearFocus release is available.</li>
          <li>If you add a filter list by its web address, Chrome downloads that list from the address you gave.</li>
          <li>If you choose &ldquo;Report a missed ad&rdquo;, a report page opens with the site&rsquo;s address filled in. Nothing is sent unless you submit it.</li>
        </ul>

        <h2>The permissions it asks for</h2>
        <ul>
          <li><strong>Access to websites.</strong> An ad on a page can only be hidden by reading that page. Basic strength works without it.</li>
          <li><strong>Block requests.</strong> Chrome compares each request with the lists that come with ClearFocus and stops the ones that match.</li>
          <li><strong>Storage and alarms.</strong> These keep your settings, run the 12-hour update check, and end a site pause on time.</li>
          <li><strong>Scripts, user scripts and an offscreen page.</strong> These run the filters, including any you add yourself.</li>
        </ul>

        <h2>Licence</h2>
        <p>ClearFocus is distributed under the <a href="https://www.gnu.org/licenses/gpl-3.0.html" target="_blank" rel="noopener">GNU General Public License, version 3</a>, with no warranty. Ad-blocking effectiveness varies by website, and complete removal of every ad cannot be guaranteed.</p>
        <p>The full licence (<code>LICENSE.txt</code>) and open-source notices (<code>CLEARFOCUS-NOTICE.txt</code>) are included inside <a href={zip} download={zipFile}>{zipFile}</a>.{source ? <> Source code is <a href={source} target="_blank" rel="noopener">available here</a>.</> : <> To request the corresponding source package under GPLv3, write to <a href={`mailto:${email}?subject=ClearFocus%20source`}>{email}</a>.</>}</p>

        <h2>Contact</h2>
        <p>Write to <a href={`mailto:${email}?subject=ClearFocus%20privacy`}>{email}</a>, or go <Link href="/clearfocus">back to ClearFocus</Link>.</p>
      </article>
    </Shell>
  )
}
