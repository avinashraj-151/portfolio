import { pageMeta } from "@/lib/site"
import Shell from "../Shell"
import s from "../hopto13.module.css"

export const metadata = { ...pageMeta({ title: "Hop to 13 terms of service", description: "The simple rules for playing the number puzzle game Hop to 13.", path: "/hopto13/terms", image: "/hopto13/share.jpg" }), icons: { icon: "/hopto13/icon.png", apple: "/hopto13/icon.png" } }
export const viewport = { themeColor: "#0072e5" }

export default function TermsPage() {
  return (
    <Shell>
      <article id="main" className={s.policy}>
        <h1>Terms of service</h1>
        <p className={s.date}>Hop to 13. Last updated: 2 January 2027</p>
        <p>By playing Hop to 13 you agree to these rules. If you do not agree, please do not use the game.</p>
        <h2>The game</h2>
        <p>The game is made by Avinash Raj, India. You may play it on your own devices, for yourself. The name, the pictures, the sounds and the puzzles belong to us or to the people who let us use them. Please do not copy, change or sell them. Pictures and videos of your own play may be shared.</p>
        <h2>Coins and things in the game</h2>
        <p>Coins, hints, outfits and prizes only work inside the game. They are not money, and cannot be paid out, sold or given to somebody else.</p>
        <h2>Play fair</h2>
        <ul>
        <li>Choose a friendly nickname that does not hurt or copy anybody.</li>
        <li>Do not use changed versions of the game or other tricks to cheat.</li>
        <li>Do not disturb the server or other players.</li>
        </ul>
        <p>If somebody breaks these rules, we may switch off online play for that player.</p>
        <h2>Online parts</h2>
        <p>Online saving, the league, friends and events need internet. We work to keep them running, but they can stop for a while, change or end. In the weekly league and in Sky Hop, sample players can fill empty places.</p>
        <h2>No promise of perfection</h2>
        <p>The game is offered as it is. We repair errors when we can, but we cannot promise that it always works on every phone. As far as the law allows, we are not responsible for loss that comes from using the game. Rights that the law gives you stay as they are.</p>
        <h2>Your data</h2>
        <p>The <a href="/hopto13/privacy">privacy policy</a> says what we keep and how you can delete it.</p>
        <h2>Changes and law</h2>
        <p>We can change these terms. The new text and its date will be on this page. The law of India applies, together with the consumer rights of the place where you live.</p>
        <h2>Contact</h2>
        <p><a href="mailto:avinashrajraj628@gmail.com?subject=Hop%20to%2013">avinashrajraj628@gmail.com</a></p>
      </article>
    </Shell>
  )
}
