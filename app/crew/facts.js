/* Everything the Crew page says about the app, taken from its source and docs in December 2026. */

/* On the day there is a public download, put its address here. The buttons follow. */
export const download = ""
export const needs = "macOS 14 or later"

/* The first two agents work at the same time; the third looks at what they made. */
export const goals = [
  {
    name: "Fix the search crash",
    steps: [
      ["Fix the crash", ["Reading SearchView.swift", "Found it: the search is empty", "Fixed, and the app builds"], "SearchView.swift", 9, 4],
      ["Write the tests", ["Adding a test for an empty search", "Adding a test for only spaces", "Two tests ready"], "SearchTests.swift", 22, 0],
      ["Review both", ["Reading both changes", "Running 48 tests", "48 of 48 passed"], "48 tests passed", 0, 0],
    ],
  },
  {
    name: "Add a dark theme",
    steps: [
      ["Make the colours", ["Reading 12 screens", "31 colours put in 9 groups", "Dark colours ready"], "Colors.swift", 64, 31],
      ["Build the switch", ["Adding a switch in Settings", "Saving the choice", "The switch works"], "Settings.swift", 38, 2],
      ["Check every screen", ["Opening 12 screens", "Looking at the contrast", "All 12 are easy to read"], "12 screens checked", 0, 0],
    ],
  },
  {
    name: "Write the release notes",
    steps: [
      ["List what is new", ["Reading the last 26 commits", "5 new things found", "Written in plain words"], "new.md", 18, 0],
      ["List what is fixed", ["Reading the closed issues", "7 fixes found", "Written in plain words"], "fixed.md", 21, 0],
      ["Check every line", ["Comparing the notes with the code", "One line corrected", "All 12 are true"], "12 lines checked", 1, 1],
    ],
  },
]

export const crew = [
  { name: "Nova", bug: "aviator", on: "Claude Code" },
  { name: "Echo", bug: "builder", on: "Codex" },
  { name: "Pixel", bug: "detective", on: "Gemini" },
]

export const asks = [
  { say: "Plan a mission to fix the checkout crash", pose: "talk", reply: "Planned. It has three steps, and nobody starts until you approve it." },
  { say: "Catch me up", pose: "happy", reply: "Nova finished the sign-in fix and its checks passed. Echo is still on the tests." },
  { say: "Tell Echo to add tests", pose: "smile", reply: "Sent to Echo. It will start when its current step is done." },
  { say: "Merge Nova’s work", pose: "happy", reply: "You said merge, so I merged it. The checks had passed." },
  { say: "What’s ready?", pose: "calm", reply: "One thing: the search fix is waiting in Code Review." },
]

export const abilities = [
  ["You approve the plan", "Say a goal and Crew splits it into steps. No agent starts until you press Start mission."],
  ["You approve the merge", "Every change waits in Code Review with its checks. Accept it one file at a time, or merge it all."],
  ["A second pair of eyes", "Crew prefers a reviewer that did not write the change, on another company’s model when one is free."],
  ["GitHub without leaving", "Commit, push, pull, branches and pull requests are on one page for each project."],
  ["Fewer wasted tokens", "Test and build logs stay out of the chat, and small jobs go to lighter models."],
  ["Your phone as a remote", "Scan a code to see every agent, give one a task or answer its question from your phone."],
]

export const studio = [
  ["docs", "Docs", "Write briefs and notes with a formatting bar, comments and export."],
  ["slides", "Slides", "Paste an outline and each heading becomes a slide."],
  ["sheets", "Sheets", "Tables with formulas and several tabs, exported to Excel."],
  ["design", "Design", "Draw a screen freely, then ask an agent of your choice to change it."],
  ["whiteboards", "Whiteboards", "Sticky notes, shapes and arrows for thinking out loud."],
  ["data", "Data", "Turn a few numbers or a CSV file into a chart."],
]

export const faqs = [
  ["What is Crew?", "Crew is a native Mac app, made by Avinash Raj, that runs several AI coding agents on one project at the same time. You say a goal, approve the plan, and review the work before it is merged. A voice assistant called Buddy leads the agents."],
  ["Which AI agents work with Crew?", "Claude Code, Codex, Gemini, Cursor, Antigravity and OpenCode. You sign in with your own accounts, and you can add more than one account for the same service."],
  ["How do several agents work on one project without breaking it?", "Each agent gets its own copy of the project, as a separate Git worktree and branch. Its changes reach your project only when you merge them. If a merge conflicts, Crew undoes it."],
  ["Does Crew change my code without asking?", "No. You approve the plan before any agent starts, and you approve each merge. Buddy merges only when you clearly say merge."],
  ["What is Buddy?", "Buddy is the voice assistant inside Crew. You talk to it while you work: it plans missions, passes messages to an agent and tells you what is ready. Its live voice runs on Google’s Gemini Live."],
  ["Can Crew work on a schedule?", "Yes. Give an agent a task once, every day, on weekdays or weekly. Crew must be open on your Mac at that time."],
  ["What do I need to run Crew?", "A Mac with macOS 14 or later, and an account for each AI agent you want to use. Those services set their own prices and limits."],
  ["Can I download Crew today?", "Not yet. Crew is in development and Avinash uses it on his own projects. Send an email and he will tell you when it is ready."],
]
