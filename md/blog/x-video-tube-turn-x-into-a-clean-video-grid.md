---
title: "X Video Tube: Turn X Into a Clean Video Grid"
description: "I made X Video Tube, a free, open source extension and app that turns x.com into a clean, dark, YouTube style grid of videos only. It's for Chrome, Edge, Windows, macOS, Linux and Android. No API fees."
canonical: "https://steveknowsweb.com/blog/x-video-tube-turn-x-into-a-clean-video-grid"
date: "2026-12-11"
author: "Steve Luiting"
category: "Experiments"
tags: "X Video Tube, Open Source, Browser Extension, Chrome, Edge, Video, Windows, macOS, Linux, Android"
language: "en"
---
I like watching videos on X, but the regular timeline mixes them in with everything else. Text posts, replies, ads. I mostly wanted the videos, laid out so I could browse them the way I browse YouTube. So I built a little browser extension that does that, and I called it **X Video Tube**.

Honestly, I always thought X would add something like this themselves. Kind of like a Transformer robot, where you could switch layouts on the fly. "I want YouTube-style video mode." "I want text-only mode." Or "original flavor mode" when you just want plain old X.

X never built it, so I decided to build it myself, with the help of Grok Bot.

It's free and [open source on GitHub](https://github.com/stevel4857/x-video-tube), under the MIT license. The extension is at version 1.5.1 for Chrome and Edge, and there are now apps for Windows, macOS, Linux and Android too.

It works on Windows, Mac and Linux. A Firefox add-on is coming soon to Firefox Add-ons, and an updated version, with new features like bookmark folders, is coming to the Chrome Web Store soon.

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

### Downloads

Everything is on the [latest GitHub release](https://github.com/stevel4857/x-video-tube/releases/latest), so these links always point to the newest builds.

-   **Chrome & Edge extension** (latest build): the source zip. Unzip it and load the folder it creates, the one with `manifest.json` inside, with Load unpacked. The steps are below. [Download the latest X Video Tube (.zip)](https://steveknowsweb.com/downloads/x-video-tube-latest.zip) or [Get it on GitHub](https://github.com/stevel4857/x-video-tube/releases/latest)
-   **Windows:** a portable `.exe` that just runs, or a setup `.exe` that installs it. [Get it on GitHub](https://github.com/stevel4857/x-video-tube/releases/latest)
-   **macOS:** a `.dmg` file. [Get it on GitHub](https://github.com/stevel4857/x-video-tube/releases/latest)
-   **Linux:** an `.AppImage` file. [Get it on GitHub](https://github.com/stevel4857/x-video-tube/releases/latest)
-   **Android:** an `.apk` file (v1.5.5). [Get it on GitHub](https://github.com/stevel4857/x-video-tube/releases/latest)

The desktop builds for Windows, macOS and Linux are unsigned. On Windows, SmartScreen may say "Windows protected your PC". Click **More info**, then **Run anyway**. On a Mac, if it says the app is blocked, right click the app and choose **Open**. The Android app isn't in the Play Store, so you download the APK from GitHub Releases and install it yourself. If Android asks, allow your browser or Files app to install unknown apps.

### How to install it

For the Chrome and Edge extension, you load it yourself. It takes about a minute.

1.  **1.** Go to [github.com/stevel4857/x-video-tube](https://github.com/stevel4857/x-video-tube), click the green **Code** button and choose **Download ZIP**. Or grab the source zip from the [latest release](https://github.com/stevel4857/x-video-tube/releases/latest) if it's listed there. Unzip it. If you downloaded the zip from this page, you get a folder like `x-video-tube-latest` with `manifest.json` inside. If you got it from GitHub, it is the `x-video-tube` folder.
2.  **2.** Open the extensions page. In Chrome, type `chrome://extensions` in the address bar. In Edge, type `edge://extensions`.
3.  **3.** Turn on **Developer mode**. It's in the top right corner in Chrome, and in the left menu in Edge.
4.  **4.** Click **Load unpacked** and pick the unzipped folder itself, the one with `manifest.json` inside, not a file inside it.
5.  **5.** Open [x.com](https://x.com) and refresh the page. That's it.

If Alt+V doesn't work, another extension might already be using it. You can change it at `chrome://extensions/shortcuts` (in Edge, `edge://extensions/shortcuts`).

### A couple of honest notes

The grid only shows videos that X has loaded in the feed you're on, though it keeps looking as you load more. And X changes how its pages are built now and then. If the grid ever starts missing videos, it'll probably need an update. If that happens, let me know.

You can grab it here: [latest release on GitHub](https://github.com/stevel4857/x-video-tube/releases/latest), or see the code at [github.com/stevel4857/x-video-tube](https://github.com/stevel4857/x-video-tube).

### Ideas, bugs, and tips

Have an idea for X Video Tube, or found a bug? Post it on [GitHub Issues](https://github.com/stevel4857/x-video-tube/issues). If you don't use GitHub, you can reach me through my [contact page](https://steveknowsweb.com/#contact) instead.

X Video Tube is free. If you like it and want to help keep it going, you can leave a tip in my [Stripe tip jar](https://buy.stripe.com/00w28s08j8nZ4jv2mTaIM01). Thanks!

[![QR code for the X Video Tube tip jar](https://steveknowsweb.com/assets/images/x-video-tube-post/x-video-tube-tip-qr.png)](https://buy.stripe.com/00w28s08j8nZ4jv2mTaIM01)

Scan to tip on your phone

*Related: [WordCut: Free Video Editor for Windows](https://steveknowsweb.com/blog/wordcut-free-video-editor-for-windows).*
