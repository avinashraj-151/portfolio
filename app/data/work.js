/*
 * Every project on the site.
 * color: the band behind it (white, neel, leaf, lotus, haldi). demo: the thing visitors can try.
 * plate: the picture on its round plate on the home page, and the colour behind it.
 * why / what / how: a heading first, then the paragraphs or list under it.
 */
export const work = [
  {
    id: "gateexam",
    name: "GateExam",
    color: "white",
    href: "/work/gateexam",
    url: "https://gateexam.org",
    line: "A complete preparation platform for the GATE Computer Science exam.",
    title: "GateExam case study: an AI prep platform for GATE CS",
    desc: "How Avinash Raj designed and built GateExam: syllabus roadmap, previous-year questions, timed mocks and an AI tutor for GATE Computer Science.",
    category: "EducationalApplication",
    os: "Web",
    meta: {
      Role: "Full-stack developer and creator",
      Status: "Live, since 2025",
      Students: "660+ preparing for GATE CS 2027",
      "Built with": "Next.js, React, Node.js, Tailwind CSS, PostgreSQL"
    },
    why: [
      "Aspirants study without a plan",
      "Most people preparing for GATE repeat the topics they already like, lose marks on the ones they avoid, and meet the real exam screen for the first time on exam day.",
      "GateExam puts the plan, the practice and the feedback in one place, so the next thing to study is never a guess."
    ],
    what: [
      "What it does",
      "A roadmap that tracks the whole syllabus",
      "Fifteen years of previous questions, sorted by topic",
      "Timed mocks in the style of the real exam screen, with its calculator and question palette",
      "Reports on weak topics and time spent per question",
      "An AI tutor that explains a wrong answer on the spot"
    ],
    how: [
      "How it earns",
      "The free plan covers the roadmap, daily questions and limited mocks. Paid plans open every question, the full mock series and more AI help.",
      "A free 30-day challenge, 15 questions a day with a leaderboard, gives new students a reason to come back tomorrow."
    ],
    demo: "exam",
    demoHead: "Sit five questions",
    shot: {
      src: "/project5.png",
      width: 2898,
      height: 1594,
      alt: "The GateExam home page"
    }
  },
  {
    id: "realcalculators",
    name: "RealCalculators",
    color: "neel",
    href: "/work/realcalculators",
    url: "https://www.realcalculators.com/",
    line: "166 free calculators for money, health, maths and everyday sums.",
    title: "RealCalculators case study: 166 free online calculators",
    desc: "How Avinash Raj built RealCalculators: 166 free calculators that show their formula, run in the browser and need no account.",
    category: "UtilitiesApplication",
    os: "Web",
    meta: {
      Status: "Live",
      Calculators: "166 in four categories",
      Cost: "Free, no account",
      Email: "Automated with Resend"
    },
    why: [
      "An answer you can check",
      "A calculator that only prints a number asks for a lot of trust, and money and health questions deserve better.",
      "Every RealCalculators page shows its formula with a worked example, so people can follow the sum as well as use it."
    ],
    what: [
      "What it does",
      "Live results as you type",
      "Plain questions, such as “when is my baby due?”, that lead to the right calculator",
      "Metric and US units on many calculators",
      "Sums run in the browser, so the numbers stay there",
      "Embed codes, so other sites can use a calculator"
    ],
    how: [
      "How it is organised",
      "67 financial calculators, 45 everyday, 31 health and fitness, and 23 maths. Pages carry the date they were last updated, and corrections are listed in public.",
      "The site is paid for by ads, so the tools stay free."
    ],
    demo: "loan",
    demoHead: "Move the sliders",
    shot: {
      src: "/project1.png",
      width: 2922,
      height: 1590,
      alt: "An earlier version of the RealCalculators home page"
    }
  },
  {
    id: "cricdeck",
    name: "CricDeck",
    color: "leaf",
    href: "/cricdeck",
    line: "The cricket trump card game from school, made for Android.",
    title: "CricDeck: cricket trump card game for Android",
    desc: "CricDeck is a cricket trump card game for Android by Avinash Raj, getting ready to launch in India.",
    category: "GameApplication",
    os: "Android",
    meta: {
      Status: "Getting ready to launch",
      Platform: "Android",
      "First country": "India"
    },
    why: [
      "The game every bench knew",
      "Trump cards needed a full deck and a friend next to you. CricDeck puts both on the phone."
    ],
    what: [
      "What is in it",
      "120 cards, each with six numbers to call",
      "Matches against the computer, a friend beside you, a private room or players online",
      "Four formats, from a two-minute Super Over to a full deck"
    ],
    demo: "trump",
    demoHead: "Play a Super Over"
  },
  {
    id: "crew",
    name: "Crew",
    color: "lotus",
    href: "/crew",
    line: "A Mac app that runs a crew of AI agents, so one person can work like a team.",
    title: "Crew: a Mac app for running a team of AI agents",
    desc: "Crew is a native Mac app by Avinash Raj for running a team of AI agents on real projects, with a voice assistant called Buddy.",
    category: "DeveloperApplication",
    os: "macOS",
    meta: {
      Status: "In development",
      Platform: "Mac",
      "Built with": "Swift",
      Voice: "Buddy, a live voice assistant"
    },
    why: [
      "One agent is a helper. A crew is a team.",
      "A single AI chat does one thing at a time and forgets who was meant to do what. Crew gives each agent a role and keeps the work of all of them in one window.",
      "I use it on my own projects. Parts of CricDeck were made with it."
    ],
    what: [
      "What it is for",
      "Running several agents side by side, each with its own role",
      "Buddy, a voice assistant you talk to while you work",
      "Studio, a space for design work with an agent you choose",
      "Reviewing code for each project in one place"
    ],
    demo: "crew",
    demoHead: "Hand over a job"
  },
  {
    id: "snapfold",
    name: "SnapFold",
    color: "haldi",
    href: "/snapfold",
    url: "https://play.google.com/store/apps/details?id=com.snapfold.app&utm_source=avinashraj.in&utm_medium=website&utm_campaign=portfolio",
    visit: "Get it on Google Play",
    line: "A free Android app that turns photos into clean PDFs, without the internet.",
    demo: "crop"
  },
  {
    id: "clearfocus",
    name: "ClearFocus",
    color: "white",
    href: "/clearfocus",
    line: "A free ad blocker for Chrome that clears ads, trackers and pop-ups off the page.",
    title: "ClearFocus: free ad blocker for Chrome",
    desc: "ClearFocus is a free, open-source ad blocker for Chrome by Avinash Raj that blocks ads, trackers, pop-ups and sponsored clutter.",
    category: "BrowserApplication",
    os: "Chrome",
    demo: "clear"
  },
  {
    id: "nextmatch",
    plate: ["pair", "pinkish"],
    name: "NextMatch",
    color: "lotus",
    href: "/work/nextmatch",
    url: "https://nextmatch-kappa.vercel.app/",
    line: "A calmer dating app: a few good matches a day, and no endless swiping.",
    title: "NextMatch case study: a calmer dating app",
    desc: "How Avinash Raj designed and built NextMatch, a dating app with a short daily list of matches, real-time chat and photos that start blurred.",
    category: "SocialNetworkingApplication",
    os: "Web",
    meta: {
      Status: "Online",
      Type: "Dating app",
      Chat: "Real time",
      "Built with": "Supabase"
    },
    why: [
      "Swiping wears people out",
      "Dating apps are built to be scrolled. NextMatch starts from the opposite idea: a short list each day, chosen for you, with time to read it.",
      "Photos are blurred by default, so a profile is read before it is judged."
    ],
    what: [
      "What it does",
      "A short list of matches each morning",
      "Profile cards and a match flow",
      "Real-time chat with prompts to start a conversation",
      "Controls over who can see what"
    ],
    how: [
      "How a match happens",
      "Build a profile, get a few picks each day, and open with a prompt instead of “hi”.",
      "Profiles, matches and messages sit on Supabase, which also carries the live chat."
    ],
    demo: "match",
    demoHead: "Say hello to someone",
    shot: {
      src: "/project4.png",
      width: 2940,
      height: 1608,
      alt: "The NextMatch home page"
    }
  },
  {
    id: "testseries",
    plate: ["answers", "sky"],
    name: "TestSeries",
    color: "leaf",
    href: "/work/testseries",
    url: "https://testseries-navy.vercel.app/",
    line: "Mock tests for GATE that feel like the real exam hall screen.",
    title: "TestSeries case study: GATE mock tests online",
    desc: "TestSeries by Avinash Raj: 48 GATE-style mock tests with a question palette, virtual calculator, worked solutions and a results report.",
    category: "EducationalApplication",
    os: "Web",
    meta: {
      Status: "Online",
      Exam: "GATE Computer Science",
      "Full series": "48 tests",
      Devices: "Desktop, laptop and tablet"
    },
    why: [
      "The screen is part of the exam",
      "GATE is taken on a computer, with its own palette, calculator and rules. People lose time to the interface before they lose marks to the questions.",
      "TestSeries copies that experience, so exam day looks familiar."
    ],
    what: [
      "What it does",
      "All three question types: multiple choice, multiple select and numerical",
      "A question palette and a virtual calculator",
      "Step-by-step written solutions",
      "A report after each test, with rank comparison"
    ],
    how: [
      "How the series builds up",
      "Short topic tests come first, then whole subjects, then full papers at three levels.",
      "Half of the practice time is spent on full papers, because stamina is what a three-hour exam tests."
    ],
    demo: "tests",
    demoHead: "72 hours of practice",
    shot: {
      src: "/project3.png",
      width: 2926,
      height: 1584,
      alt: "The TestSeries home page"
    }
  },
  {
    id: "github-finder",
    plate: ["squares", "sun"],
    name: "GitHub Finder",
    color: "white",
    href: "/work/github-finder",
    url: "https://githubusertracker.vercel.app/",
    line: "Look up any GitHub user and their repositories in one search.",
    title: "GitHub Finder: search GitHub users and repositories",
    desc: "GitHub Finder by Avinash Raj: a fast, dark interface for searching GitHub users and browsing their repositories.",
    category: "DeveloperApplication",
    os: "Web",
    meta: {
      Status: "Online",
      Type: "Developer tool",
      Searches: "Users and repositories",
      Interface: "Dark"
    },
    why: [
      "One question, one box",
      "Sometimes you only want to know who someone is on GitHub and what they have built. GitHub Finder answers that and nothing else."
    ],
    what: [
      "What it does",
      "Finds GitHub users by name",
      "Lists their repositories",
      "Keeps to one clean, dark interface"
    ],
    shot: {
      src: "/project2.png",
      width: 2918,
      height: 1586,
      alt: "GitHub Finder showing a profile and its repositories"
    }
  }
]

/** The five fish in the river on the home page, largest first. */
export const lead = ["gateexam", "realcalculators", "cricdeck", "crew", "snapfold"]

export const earlier = ["nextmatch", "testseries", "github-finder"]

export const project = (id) => work.find((w) => w.id === id)
