import { version } from "./facts"
import s from "./cricdeck.module.css"

const Table = ({ head, rows, label }) => (
  <div className={s.tableWrap}>
    <table aria-label={label}>
      <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r[1] + r[2]}>{r.map((c, i) => (i ? <td key={i}>{c}</td> : <th key={i} scope="row">{c}</th>))}</tr>)}</tbody>
    </table>
  </div>
)
const Rank = ({ id, name }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <span className={s.rank}><img src={`/cricdeck/rank-${id}.webp`} alt="" width={40} height={36} loading="lazy" />{name}</span>
)

const rules = [
  ["cards", "The cards", <>
    <p>Every card is one cricketer with six numbers: matches, career runs, batting average, strike rate, centuries and wickets.</p>
    <p><strong>On all six, the higher number wins.</strong></p>
    <p>There are 120 cards: 43 Common, 42 Rare, 21 Epic and 14 Legend. You start with 20.</p>
  </>],
  ["calling", "Who calls", <>
    <p>You see only your own top card. The player whose turn it is calls one number, and both cards are compared on it.</p>
    <ul>
      <li>Against the computer, you call first. Online, the first caller is picked at random.</li>
      <li>Whoever wins a round calls the next one.</li>
      <li>After a tie, the same player calls again.</li>
    </ul>
  </>],
  ["ties", "Ties and the pot", <>
    <p>If the two numbers are equal, nobody wins the round. Both cards go into the pot.</p>
    <p>The winner of the next round takes that round and everything in the pot. In Super Over, each tied round adds one point to it.</p>
  </>],
  ["ending", "Winning the match", <>
    <p><strong>Super Over:</strong> each round is worth one point, and the most points after six rounds wins. If it is level, you play on until one player leads.</p>
    <p><strong>Quick Duel, Standard and Full Deck:</strong> the winner of a round takes both cards to the bottom of their pile. The match ends when one player has every card.</p>
  </>],
  ["squad", "Your squad", <>
    <p>Pick 16 of your cards and put them in a batting order. You play with these cards against the computer, online and with friends.</p>
    <p>Super Over and Quick Duel use six of them, Standard uses ten and Full Deck uses all sixteen. A card that has played goes to the back, so all sixteen get a turn before anyone plays again.</p>
    <p>If you do not pick a squad, the game uses your best sixteen.</p>
  </>],
  ["online", "Playing online", <>
    <ul>
      <li>You have <strong>15 seconds</strong> to call. If time runs out, the game calls your card&rsquo;s strongest number for you.</li>
      <li>Run out of time twice in a row and you lose the match.</li>
      <li>If your connection drops, you have <strong>30 seconds</strong> to come back.</li>
      <li>If you leave, your opponent wins.</li>
    </ul>
  </>],
  ["entries", "Coins and entries", <>
    <p>You win coins by playing. They are for the game only: they have no cash value and cannot be exchanged for money.</p>
    <p>Both players pay the same entry for a ranked match. The winner gets 90% of the two entries together.</p>
    <Table label="Ranked match entries" head={["Ground", "Entry", "Winner gets", "Opens at"]} rows={[["Rookie Nets", "50", "90", "The start"], ["Club", "100", "180", "The start"], ["County", "250", "450", "Level 3"], ["International", "500", "900", "Level 5"], ["Champions", "1,000", "1,800", "Level 8"]]} />
    <p>Private rooms can be free. With an entry, you can play the same friend twice a day. If a player leaves in the first two rounds, the other one gets their own entry back and there is no prize.</p>
  </>],
  ["ranks", "Ranks and seasons", <>
    <p>A ranked win adds about 25 rank points and a loss takes about 25 away. Beating a stronger player gives you more, up to 45.</p>
    <Table label="Ranks" head={["Rank", "Points", "Coins at season end"]} rows={[[<Rank key="b" id="bronze" name="Bronze" />, "0", "150"], [<Rank key="s" id="silver" name="Silver" />, "1,000", "400"], [<Rank key="g" id="gold" name="Gold" />, "1,500", "800"], [<Rank key="p" id="platinum" name="Platinum" />, "2,000", "1,500"], [<Rank key="d" id="diamond" name="Diamond" />, "2,500", "2,500"], [<Rank key="l" id="legend" name="Legend" />, "3,000", "4,000"]]} />
    <p>The first loss that would drop you out of a rank does not: you stay at its lowest point. A season is one calendar month. When it ends, everyone who played gets their coins and all rank points are halved.</p>
  </>],
  ["cup", "The Weekly Cup", <>
    <p>The Cup runs from Monday to Sunday and is played in Super Over. Each Cup match costs 200 coins, taken only when an opponent is found.</p>
    <ul>
      <li>A win is worth 3 points and a loss 1.</li>
      <li>From your third win in a row, each win is worth 1 extra.</li>
      <li>Only your best 15 results count.</li>
      <li>The top 100 share the prize coins. First place gets 20% of them.</li>
      <li>Play five matches against five different players and you get a Standard Pack, wherever you finish.</li>
    </ul>
  </>],
  ["packs", "Daily rewards and packs", <>
    <p>Open the game each day for coins. Days 7, 14, 21 and 28 in a row also give you a chest with cards. Miss a day and the count starts again.</p>
    <Table label="Card packs" head={["Pack", "Coins", "Cards", "You always get"]} rows={[["Standard", "250", "1", "Rare or better"], ["Premium", "600", "2", "At least one Epic or better"], ["Legend", "1,500", "3", "At least one Legend"]]} />
    <p>The chance of each kind of card is shown in the game&rsquo;s store before you open a pack. A card you already have turns into coins.</p>
  </>],
  ["fair", "Fair play", <>
    <ul>
      <li>The computer never looks at your card, at any level.</li>
      <li>Online, your opponent&rsquo;s card reaches your phone only when it is turned over.</li>
      <li>In ranked matches you play real people. A computer player is never passed off as one.</li>
    </ul>
  </>],
]

export default function Rules() {
  return (
    <div className={s.rulebook}>
      <div className={s.ruleIndex}>
        <h2 id="rules-title">The rules</h2>
        <p>For version {version} of the game. Coin amounts can change in an update.</p>
        <nav aria-label="Rules">
          <ol>{rules.map(([id, name]) => <li key={id}><a href={`#rule-${id}`}>{name}</a></li>)}</ol>
        </nav>
      </div>
      <div className={s.ruleList}>
        {rules.map(([id, name, body], i) => (
          <section key={id} id={`rule-${id}`} aria-labelledby={`rule-${id}-title`}>
            <h3 id={`rule-${id}-title`}><b>{i + 1}</b>{name}</h3>
            <div>{body}</div>
          </section>
        ))}
      </div>
    </div>
  )
}
