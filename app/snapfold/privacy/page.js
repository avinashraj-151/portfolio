import { email, pageMeta } from "@/lib/site"
import Shell from "../Shell"
import s from "../snapfold.module.css"

export const metadata = pageMeta({ title: "Privacy policy for SnapFold", description: "What stays on your phone and what Google receives for ads. This policy covers SnapFold 2.0.0 and later.", path: "/snapfold/privacy", image: "/snapfold/feature-graphic.png" })
export const viewport = { themeColor: "#45dff8" }

/* The app shows the same text. Change both together. */
const policy = [
  ["The short version", "SnapFold has no account and no server of its own. The PDFs, photos and everything else you make or open stay on your phone.", "SnapFold shows ads from Google. To do that, Google receives some information about your device, listed below. It never receives your files or what you type."],
  ["What stays on your phone", "Your PDFs, pictures, saved signature and settings are kept only in the app’s own storage. When you tap Save to phone, a copy goes to your Gallery, to Downloads or to a folder you choose. Every tool runs on the phone.", "Passwords you use to protect or unlock a PDF are not saved.", "A photo can hold hidden details, such as the place where it was taken. SnapFold does not send them anywhere. Remove Metadata makes a copy without them, for when you share a photo.", "If you share a file, it goes where you send it. From then on, that app or service looks after it."],
  ["What Google receives for ads", "SnapFold uses Google AdMob. Google’s ads software collects and shares your IP address, how you interact with ads and the app, such as opening it and tapping, crash and performance information, and device identifiers such as the advertising ID. Google uses it for advertising, analytics and preventing fraud. It is encrypted while being sent.", "SnapFold asks Google for ads that are not personalised. Where the law requires it, you are asked for consent first, and you can change your answer in Settings.", "You can reset or delete the advertising ID in your phone’s own settings, under Google, then Ads.", <>How Google uses this information: <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a></>],
  ["When the internet is used", "Only for the ads, and for the consent question that goes with them. The tools work without a connection."],
  ["Permissions", "Camera: to take pictures for Images to PDF, or of your signature in Sign PDF. A picture is taken only when you press the button.", "Photos and files: only the ones you choose."],
  ["Deleting your data", "Delete any file in the Files tab. Uninstalling SnapFold removes everything it keeps in its own storage. Copies you saved to a folder of your own stay there until you delete them."],
  ["Children", "SnapFold is made for a general audience and is not directed at children under 13."],
  ["Contact", "For questions about privacy, write to the developer email on SnapFold’s page on Google Play.", <>Email: <a href={`mailto:${email}?subject=SnapFold%20privacy`}>{email}</a></>],
  ["Changes", "If this policy changes, the new version appears here and in the app with a new date."],
]

export default function PrivacyPage() {
  return (
    <Shell>
      <article id="main" className={s.policy}>
        <h1>Privacy policy for SnapFold</h1>
        <p className={s.date}>Last changed 28 December 2026. This policy covers SnapFold 2.0.0 and later. Versions before 2.0.0 show no ads.</p>
        {policy.map(([title, ...text]) => <section key={title}><h2>{title}</h2>{text.map((t, i) => <p key={i}>{t}</p>)}</section>)}
      </article>
    </Shell>
  )
}
