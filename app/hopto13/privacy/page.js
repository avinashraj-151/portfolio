import { pageMeta } from "@/lib/site"
import Shell from "../Shell"
import s from "../hopto13.module.css"

export const metadata = { ...pageMeta({ title: "Hop to 13 privacy policy and data deletion", description: "What the number puzzle game Hop to 13 keeps online and why, what Google sign-in is used for, and how to delete everything.", path: "/hopto13/privacy", image: "/hopto13/share.jpg" }), icons: { icon: "/hopto13/icon.png", apple: "/hopto13/icon.png" } }
export const viewport = { themeColor: "#0072e5" }

export default function PrivacyPage() {
  return (
    <Shell>
      <article id="main" className={s.policy}>
        <h1>Privacy policy</h1>
        <p className={s.date}>Hop to 13. Last updated: 2 January 2027</p>
        <p><strong>In short:</strong> you can play without an account. The game saves your progress online so it does not get lost. We do not sell your data. You can switch online saving off or delete your online data in the game at any time.</p>
        <h2>Who we are</h2>
        <p>Hop to 13 is made by Avinash Raj, India. Questions about your data: <a href="mailto:avinashrajraj628@gmail.com?subject=Hop%20to%2013%20privacy">avinashrajraj628@gmail.com</a>.</p>
        <h2>What we keep online</h2>
        <p>When the phone has internet, the game makes a player number for you and saves these things on our server. You do not have to give your real name.</p>
        <ul>
        <li><strong>Player number, friend code, app version, and when you started and last played.</strong> To find your save and to run the game.</li>
        <li><strong>Your nickname and the picture you choose from the game.</strong> To show you in the league and to your friends.</li>
        <li><strong>Levels, stars, coins, outfits, streak, trophies and results.</strong> To keep your progress safe.</li>
        <li><strong>Your league and your list of friends in the game.</strong> For the weekly league.</li>
        <li><strong>If the game has an error: the error text and the kind of phone, without your player number.</strong> To repair the game.</li>
        </ul>
        <p>As with every internet service, our server company also sees technical data such as your IP address for a short time, to run and protect the server.</p>
        <h2>If you sign in with Google</h2>
        <p>This is your choice. Google then gives us your Google account number, name, email address and profile picture. We use them only to sign you in and to bring back your saved game on another phone. Other players never see them. We do not use them for advertising, we do not sell them, and we do not give them to anyone except the server company that stores them for us.</p>
        <p>We do not get your Google password, and we cannot read your emails, contacts or files. Our use of information from Google follows the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including its Limited Use rules.</p>
        <h2>What stays on your phone</h2>
        <p>If you use your own photo as your picture, it stays on your phone. Reminders are made by your phone itself. We do not ask for your location, contacts or phone number.</p>
        <h2>What other players see</h2>
        <p>Your nickname, your picture from the game and your league results. Please do not use your full name as your nickname.</p>
        <h2>Where the data is</h2>
        <p>The data is stored by <a href="https://supabase.com/privacy">Supabase</a>, the company that runs our server, in London, United Kingdom. It is encrypted on its way there.</p>
        <h2>Advertising</h2>
        <p>The game does not use an advertising company at the moment. If that changes, we will change this page first.</p>
        <h2>How long we keep it</h2>
        <p>We keep your online data until you delete it. Error texts are deleted after about 30 days without the same error.</p>
        <h2>Switch online saving off</h2>
        <p>In the game, open Settings, then Online save, and use the switch. The game then keeps your progress only on your phone.</p>
        <h2 id="delete">Delete your data</h2>
        <p><strong>In the game:</strong> open Settings, then Online save, press <strong>Delete my online data</strong>, and confirm. This removes your player, save, league, friends and Google details from our database right away. It cannot be undone.</p>
        <p><strong>Without the game:</strong> write to <a href="mailto:avinashrajraj628@gmail.com?subject=Delete%20my%20Hop%20to%2013%20data">avinashrajraj628@gmail.com</a>. If you signed in with Google, write from that address. If not, tell us your friend code, your nickname and about when you last played. We delete the data within 30 days. We may ask a question first, so that nobody else can delete your game.</p>
        <p>You can also write to us to see or correct your data.</p>
        <h2>Children</h2>
        <p>We do not ask for your age. Children should ask a parent before they sign in with Google. A parent who wants a child&rsquo;s data deleted can write to us.</p>
        <h2>Changes</h2>
        <p>If we change this policy, the new text and its date will be on this page.</p>
      </article>
    </Shell>
  )
}
