---
title: "X Video Tube: Turn X Into a Clean Video Grid"
description: "I made a free, open source Chrome and Edge extension that turns x.com into a clean, dark, YouTube style grid of videos only. No API fees, and one click takes you back to normal X."
canonical: "https://steveknowsweb.com/blog/x-video-tube-turn-x-into-a-clean-video-grid"
date: "2026-12-11"
author: "Steve Luiting"
category: "Experiments"
tags: "X Video Tube, Open Source, Browser Extension, Chrome, Edge, Video"
language: "en"
---
I like watching videos on X, but the regular timeline mixes them in with everything else. Text posts, replies, ads. I mostly wanted the videos, laid out so I could browse them the way I browse YouTube. So I built a little browser extension that does that, and I called it **X Video Tube**.

It's free and [open source on GitHub](https://github.com/stevel4857/x-video-tube), under the MIT license. The current version is 1.3.0, and it works in Chrome and Edge.

### What it does

When you open [x.com](https://x.com) with it on, you get a clean, dark grid of videos and nothing else. Each card shows the thumbnail, how long the video is, and who posted it. Promoted posts are left out.

It doesn't use X's API, so there are no API fees. It costs $0 and runs right in your browser. Nothing gets uploaded anywhere, and you don't need an account or a key.

-   **It fills itself.** When the grid opens, it fills in on its own until it has about 16 videos. A small label shows progress, and there's a Stop button if you want it to quit early.
-   **Topic chips.** A row of chips lets you jump to a video only feed for Trending, AI & Tech, Film & VFX, Music, Space & Science, Funny, or Documentary.
-   **Featured row.** Two big videos sit at the top of the grid, the Most Popular and the Most Recent ones it has found so far.
-   **Full window Watch player.** Click a video and it opens on a dark stage that covers all of X, a lot like a YouTube watch page. Sound comes on automatically, and there's a Fullscreen button. It uses X's own player, so it plays just like it does on X. Press Esc to go back to the grid.
-   **Creator channels.** New in 1.3.0: click a creator's name or picture on any video card, or in the bar under the Watch player, and you get a channel page with just their videos, kind of like a YouTube channel.
-   **Back to normal X anytime.** One click on "Back to Normal X" (or Alt+V) brings the regular timeline back, and it remembers your choice.

There's also a search box at the top of the grid that searches X for videos only, plus tabs for Following, For You, Explore Videos and Bookmarks.

### How to install it

It isn't in the Chrome Web Store, so you load it yourself. It takes about a minute.

1.  **1.** Go to [github.com/stevel4857/x-video-tube](https://github.com/stevel4857/x-video-tube), click the green **Code** button and choose **Download ZIP**. Unzip it. You should end up with an `x-video-tube` folder that has `manifest.json` inside.
2.  **2.** Open the extensions page. In Chrome, type `chrome://extensions` in the address bar. In Edge, type `edge://extensions`.
3.  **3.** Turn on **Developer mode**. It's in the top right corner in Chrome, and in the left menu in Edge.
4.  **4.** Click **Load unpacked** and pick the `x-video-tube` folder itself, not a file inside it.
5.  **5.** Open [x.com](https://x.com) and refresh the page. That's it.

If Alt+V doesn't work, another extension might already be using it. You can change it at `chrome://extensions/shortcuts` (in Edge, `edge://extensions/shortcuts`).

### A couple of honest notes

The grid only shows videos that X has loaded in the feed you're on, though it keeps looking as you load more. And X changes how its pages are built now and then. If the grid ever starts missing videos, it'll probably need an update. If that happens, let me know.

You can grab it here: [github.com/stevel4857/x-video-tube](https://github.com/stevel4857/x-video-tube).

*Related: [WordCut: Free Video Editor for Windows](https://steveknowsweb.com/blog/wordcut-free-video-editor-for-windows).*
