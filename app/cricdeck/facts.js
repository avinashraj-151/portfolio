/* Everything the CricDeck page states, taken from version 1.4 of the game. Change it here when the game changes. */

/* On the day CricDeck is public on Google Play, change false to true. The buttons follow. */
export const live = false
export const store = "https://play.google.com/store/apps/details?id=com.crickettrumps.deckduel"
export const version = "1.4"

export const steps = {
  en: [
    ["Deal", "The cards are shuffled and split between you and your opponent."],
    ["Pick a number", "On your turn, tap one number on your top card: matches, runs, average, strike rate, centuries or wickets."],
    ["Win the round", "Both cards turn over. The higher number wins both cards, or a point in Super Over."],
    ["Mind the pot", "A tie sends both cards to the pot. Whoever wins the next round takes everything in it."],
    ["Win the match", "Win every card, or be ahead when the rounds run out. Wins earn coins, XP and new levels."],
  ],
  hi: [
    ["कार्ड बांटना", "पूरा डेक फेंटकर आपके और प्रतिद्वंदी के बीच बराबर बांटा जाता है।"],
    ["नंबर चुनें", "अपनी बारी पर अपने शीर्ष कार्ड का कोई नंबर चुनें: मैच, रन, औसत, स्ट्राइक रेट, शतक या विकेट।"],
    ["राउंड जीतें", "जिसका नंबर ज़्यादा होता है, वह दोनों कार्ड (या सुपर ओवर में 1 अंक) जीतता है।"],
    ["पॉट", "टाई होने पर दोनों कार्ड पॉट में चले जाते हैं। अगले राउंड का विजेता सारे कार्ड ले जाता है।"],
    ["मैच जीतें", "सभी कार्ड जीतें, या राउंड पूरे होने पर आगे रहें। जीत से सिक्के, XP और लेवल-अप मिलते हैं।"],
  ],
}
export const stepArt = [["how-deal", 150, 107], ["how-call", 150, 145], ["how-win", 150, 184], ["how-pot", 150, 144], ["how-match", 170, 189]]

export const formats = [
  { id: "super-over", name: "Super Over", cards: "6 cards each", win: "Most points after six rounds. Still level? The next point wins.", note: "About two minutes. Every online match except private rooms uses this one." },
  { id: "quick", name: "Quick Duel", cards: "6 cards each", win: "Win every card.", note: "Short, but it can turn around at any time." },
  { id: "standard", name: "Standard", cards: "10 cards each", win: "Win every card.", note: "The game as you played it at school." },
  { id: "full", name: "Full Deck", cards: "16 cards each", win: "Win every card.", note: "The long one. Your whole squad gets to bat." },
]

export const opponents = [
  ["The computer", "Three levels: Rookie, Pro and Ustaad. Works without internet."],
  ["A friend beside you", "Pass and Play, on one phone."],
  ["A friend anywhere", "Make a private room and send its six-letter code on WhatsApp."],
  ["Players online", "Ranked matches, and a Weekly Cup with a leaderboard."],
]

export const screens = [
  [1, "Pick a number, and both cards turn over", "A CricDeck match: two cards on the pitch, with batting average called and the round won"],
  [2, "Collect all 120 cards", "The CricDeck collection, showing which cards are owned"],
  [4, "Pick your 16 and set the batting order", "My Squad in CricDeck: a batting order of sixteen cards"],
  [3, "Open packs with the coins you win", "Three new cards from a CricDeck card pack"],
  [5, "Make a room for a friend", "The private room screen in CricDeck, with entry and format choices"],
  [6, "Start a match in one tap", "The CricDeck home screen, with the play button and game modes"],
]

export const faqs = [
  ["When can I get CricDeck?", "It is getting ready for Google Play and will open in India first. There is no date yet. Email us and we will tell you when it is out."],
  ["Is it free?", "Yes. CricDeck is free to download and play, and it shows ads."],
  ["Is there an iPhone version?", "No. CricDeck is made for Android phones."],
  ["Do I need the internet?", "Not to play the computer or a friend on the same phone. Ranked matches, private rooms and the Weekly Cup need it."],
  ["Do I need to sign in?", "No, you can play as a guest. Signing in with Google keeps a backup, so your cards come back on a new phone."],
  ["Can I win real money?", "No. Coins and cards have no cash value and cannot be exchanged for money."],
  ["Is it in Hindi?", "Yes. You can switch between English and Hindi in Settings at any time."],
  ["How do I delete my account?", "Open Settings, tap Delete account and confirm. The privacy policy explains what happens to your data."],
]
