import { pageMeta } from "@/lib/site"
import Shell from "../Shell"
import s from "../cricdeck.module.css"

export const metadata = pageMeta({ title: "CricDeck privacy policy and account deletion", description: "What data the CricDeck cricket card game uses and why, how ads and purchases work, and how to delete your account and everything stored with it.", path: "/cricdeck/privacy", image: "/cricdeck/share.jpg" })
export const viewport = { themeColor: "#0b1329" }

export default function PrivacyPage() {
  return (
    <Shell>
      <article id="main" className={s.policy}>
        <h1>CricDeck Privacy Policy</h1>
        <p className={s.date}>Last updated: 24 December 2026</p>
        <p>CricDeck is an Android card game. In this policy, &ldquo;CricDeck&rdquo;, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean the makers of the game. This page says what data the game uses, why, and how to delete it.</p>
        <h2>On your phone</h2>
        <p>Your progress, settings and any photo you pick for your profile are saved on your phone. Your photo is never uploaded.</p>
        <h2>When you play online</h2>
        <p>Our server, hosted by Supabase, stores a random player ID, your captain name, the built-in picture you chose, country, language, level, match results, rank, coin records, and the players you add as friends or block. We use this to run matches, rankings, friend invites and the Weekly Cup, and to stop cheating. Joining someone&rsquo;s private room makes the two of you friends; you can remove or block a friend at any time. Your friends can see when you are online. Other players can see your captain name, picture, country, level and record. As with any online service, the server also sees your IP address when you connect.</p>
        <h2>If you sign in with Google</h2>
        <p>We also store your Google name, email address and profile picture link, plus a backup of your game progress, so you can get your progress back on a new phone. We never see your Google password and never post for you. Signing in is optional, but is needed to make a purchase.</p>
        <h2>Ads</h2>
        <p>Ads are provided by Google AdMob. Google may collect and use your advertising ID, IP address, device information and how you interact with ads. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses data from apps that use its services</a>. You can reset or delete your advertising ID in your phone&rsquo;s Google settings.</p>
        <h2>Purchases</h2>
        <p>If you buy something in the game, Google Play handles the payment. We never receive your card or UPI details. We keep a record that a purchase was used, so that it is delivered once.</p>
        <h2>Sharing</h2>
        <p>We do not sell your data. It is handled by the services named above (Supabase and Google) so the game can work, and we may disclose it if the law requires.</p>
        <h2>How long we keep it</h2>
        <p>We keep online data until you delete your account, plus up to 14 days for Google accounts (see below). Finished match records are removed after about 30 days.</p>
        <h2 id="delete">Delete your account and data</h2>
        <p><strong>In the game:</strong> open Settings, tap <strong>Delete account</strong>, and confirm. Your data is erased from the phone straight away.</p>
        <ul>
        <li><strong>Guest accounts</strong> are erased from our server straight away.</li>
        <li><strong>Google accounts</strong> are hidden and locked straight away, then erased from our server after 14 days. Until then you can get your account back by signing in with the same Google account.</li>
        <li>To skip the 14 days, choose <strong>Delete forever now</strong>.</li>
        </ul>
        <p><strong>Without the game:</strong> email <a href="mailto:avinashrajraj628@gmail.com?subject=Delete%20my%20CricDeck%20account">avinashrajraj628@gmail.com</a> from the Google address you signed in with and ask us to delete your account. If you played only as a guest, include your captain name and country.</p>
        <p>Your captain name can remain in the recent matches of people you played. If you ever bought something, a purchase record that no longer points to you stays too.</p>
        <h2>Changes</h2>
        <p>If this policy changes, we will update this page and the date at the top.</p>
        <h2>Contact</h2>
        <p>CricDeck Support, <a href="mailto:avinashrajraj628@gmail.com">avinashrajraj628@gmail.com</a></p>
      </article>
    </Shell>
  )
}
