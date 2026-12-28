/* Everything the ClearFocus pages say about the extension, in one place. */

export const version = "3.4.0"
export const releasedAt = "2026-12-28"
export const zipFile = "ClearFocus-3.4.0.zip"
export const zip = `/clearfocus/${zipFile}`
export const zipSize = "4.2 MB"
export const zipSha256 = "1026be52ee2b9740ffa7c7111113bbeeaf9b8171ea397be1d4837617bbac4cf1"
export const guide = "/clearfocus/ClearFocus-Installation-Guide.pdf"
export const source = ""
export const needs = "Google Chrome 128 or later"

export const releaseNotes = [
  "Automatic privacy-preserving update checks every 12 hours with an in-popup update banner and 3-day snooze.",
  "Applies Complete mode ad-slot CSS at document start with expanded publisher, iframe and sponsored-module coverage.",
  "YouTube video ad skipping, social feed filtering on Facebook, Instagram, Reels and X, and 5/15/30-minute site pauses.",
]

export const clears = [
  ["Banner and display ads", "Removes banners, display slots, iframes and sponsored publisher modules before they crowd the page."],
  ["YouTube video ads", "Helps mute, cover and skip detected video ads and hides sponsored cards and Shorts placements."],
  ["Sponsored social posts", "Hides detected sponsored posts and promoted reels on Facebook, Instagram, Reels and X."],
  ["Trackers and ad networks", "Blocks known analytics beacons, pixels and cross-site advertising requests at the network level."],
  ["Harmful and badware sites", "Stops requests to known malicious and badware hosts before they can load."],
  ["Unwanted pop-ups", "Reduces distracting pop-ups, overlays and intrusive prompts automatically while you browse."],
  ["Live activity and smart controls", "Shows seven days of local block counts, lets you pick Off, Basic, Optimal or Complete per site, and pauses a site for 5, 15 or 30 minutes."],
]

export const levels = ["Basic", "Optimal", "Complete"]

/* [layer name, first level that includes it: 1 Basic, 2 Optimal, 3 Complete] */
export const layers = [
  ["Known ad and tracker requests", 1],
  ["Malicious and badware hosts", 1],
  ["YouTube video ad handling", 2],
  ["Social feed & Reels filtering", 2],
  ["Pop-up protection", 2],
  ["Document-start ad-slot cleanup", 3],
  ["Expanded banner & sponsored modules", 3],
]

/* Exact block-rule counts from the four bundled GPL-licensed filter lists (15,330 total). */
export const lists = [
  ["EasyPrivacy", 8498, "Trackers, beacons and ad networks"],
  ["EasyList", 3253, "Banners, display ads and pop-ups"],
  ["Web & video filters", 3148, "Curated web, video and social rules"],
  ["Badware protection", 431, "Known malware and phishing domains"],
]

export const steps = [
  ["Download and unzip ClearFocus", `Download ${zipFile} and extract it to a folder you will keep in place on your computer.`],
  ["Open Chrome’s Extensions page", "Open a new tab, go to chrome://extensions/ and press Enter."],
  ["Turn on Developer mode", "Flip the Developer mode switch in the upper-right corner."],
  ["Click Load unpacked", "Click Load unpacked and choose the extracted folder that contains manifest.json."],
  ["Pin ClearFocus", "Click the puzzle icon in Chrome’s toolbar and pin ClearFocus so its controls stay within reach."],
  ["Check your protection", "Open ClearFocus, confirm Filtering strength is set to Complete, and refresh any tabs you already had open."],
]

export const faqs = [
  [
    "What is ClearFocus?",
    "ClearFocus is a free, lightweight open-source Chrome extension designed to make browsing cleaner, safer and less distracting. It blocks ads, trackers, pop-ups and known harmful sites, helps skip YouTube video ads, and hides sponsored posts on Facebook, Instagram, Reels and X — with no manual filter creation required.",
  ],
  [
    "How do updates work without the Chrome Web Store?",
    "ClearFocus checks https://www.avinashraj.in/clearfocus/latest.json every 12 hours using a plain GET request that sends no personal or browsing data. Whenever a newer version is published, ClearFocus shows a banner right inside the popup with a Download Update button (or Remind me later for 3 days). Extract the new ZIP into your existing ClearFocus folder and click Reload ClearFocus in the popup — your settings stay intact.",
  ],
  [
    "Why do I need to keep the extracted folder in place?",
    "Chrome loads an unpacked extension directly from that folder every time the browser starts. If you delete or move the folder, Chrome cannot load ClearFocus until you add it again.",
  ],
  [
    "Does ClearFocus block every ad on every website?",
    "No ad blocker can guarantee 100% removal. Ad-blocking effectiveness varies by website, especially as video players and social feeds change their layouts, and complete removal of every ad cannot be guaranteed.",
  ],
  [
    "What is the difference between Basic, Optimal and Complete?",
    "Basic blocks known ad, tracker and badware network requests only. Optimal adds YouTube player protection, social media feed filtering and pop-up protection. Complete (the default) adds document-start ad-slot CSS and broader banner, iframe and sponsored-module cleanup.",
  ],
  [
    "Does ClearFocus track my browsing or collect personal data?",
    "No. All filtering and seven-day activity counts stay on your computer. Private windows are excluded from counts and page URLs are never stored. Update checks only fetch a static JSON file with credentials omitted and send nothing about you.",
  ],
  [
    "Which versions of Chrome are supported?",
    "ClearFocus uses Manifest V3 and requires Google Chrome 128 or later on Windows, macOS or Linux.",
  ],
  [
    "Is ClearFocus free and open source?",
    "Yes. ClearFocus is completely free with no account, no subscriptions and no ads. It is released under the GNU General Public License v3.0 — full licence terms and third-party open-source notices are included inside the ZIP and on the Privacy and licence page.",
  ],
]
