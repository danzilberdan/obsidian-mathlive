<div align="center">

<img src="https://raw.githubusercontent.com/danzilberdan/obsidian-mathlive/master/docs/images/logo.png" alt="MathLive logo" width="128">

<h1>MathLive</h1>

**Screenshot → editable equation inside Obsidian, without leaving the note.**

Math OCR and a visual equation editor for LaTeX: scan screenshots, PDFs and handwriting, correct the result visually, and keep writing.

[![Downloads](https://img.shields.io/badge/dynamic/json?logo=obsidian&logoColor=white&color=7c3aed&label=downloads&query=%24%5B%22mathlive%22%5D.downloads&url=https%3A%2F%2Fraw.githubusercontent.com%2Fobsidianmd%2Fobsidian-releases%2FHEAD%2Fcommunity-plugin-stats.json)](https://community.obsidian.md/plugins/mathlive)
[![GitHub stars](https://img.shields.io/github/stars/danzilberdan/obsidian-mathlive?style=flat&logo=github&color=f5c518)](https://github.com/danzilberdan/obsidian-mathlive/stargazers)
[![Latest release](https://img.shields.io/github/v/release/danzilberdan/obsidian-mathlive?color=10b981&label=release)](https://github.com/danzilberdan/obsidian-mathlive/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/danzilberdan/obsidian-mathlive/ci.yml?branch=master&label=tests)](https://github.com/danzilberdan/obsidian-mathlive/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/github/license/danzilberdan/obsidian-mathlive?color=blue)](LICENSE)

[**Install in Obsidian**](https://obsidian.md/plugins?id=mathlive) · [Website](https://mathlive.danz.blog) · [Pricing](https://mathlive.danz.blog/pricing) · [Report a bug](https://github.com/danzilberdan/obsidian-mathlive/issues/new/choose)

</div>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/danzilberdan/obsidian-mathlive/master/docs/images/note-dark.png">
    <img src="https://raw.githubusercontent.com/danzilberdan/obsidian-mathlive/master/docs/images/note-light.png" alt="A note with inline and block formulas edited in place by MathLive" width="820">
  </picture>
</p>

MathLive is a math OCR scanner and visual equation editor for Obsidian. Draw a box around a formula in a PDF, slide or screenshot, scan handwriting from a photo or drawing pad, or find a formula by name — MathLive turns it into editable LaTeX in your note, as inline `$...$` or block `$$...$$` math. Then click any formula to correct it visually, like in a word processor, without memorising LaTeX commands. Everything stays plain LaTeX in your Markdown files: turn MathLive off and your notes look exactly the same.

> **Free editor, optional paid cloud.** The visual editor, math keyboard and formula search are free and need no account. Cloud scanning, handwriting recognition, Magic edit and PDF-to-notes run on MathLive's servers: you get 3 trial credits with no account, then 10 free credits when you connect an account and a top-up to 5 free credits each month. Unlimited cloud use is **$39/year** or **$69 once** for Lifetime (see [Pricing](#pricing)). Scanning with your own self-hosted server is free. Full payment, account, network and data disclosures are under [Disclosures](#disclosures) below.

## Why MathLive

- **Convert → correct → keep writing.** Scan a screenshot, PDF formula, photo or handwritten equation, fix anything the OCR got wrong in the visual editor, and continue in the same note — no copy-paste round-trip through a chat window or a separate app.
- **Obsidian-correct LaTeX.** Results land as `$...$` inline or `$$...$$` block math in your Markdown, ready to edit, search and sync like the rest of your vault.
- **No LaTeX to memorise.** Edit formulas visually with a math keyboard, shorthands, tables and matrices, or find a formula by name or description and insert it in a click.
- **Works with your typing setup.** Quick Latex shorthands import, and MathLive works alongside Latex Suite instead of fighting it.

## Features

- **Edit formulas where they are.** Inline `$...$` and block `$$...$$` math turn into live editors in Live Preview. Inline formulas stay at text height, so your paragraphs don't jump around.
- **Editor window.** A focused editor for longer expressions, with `Ctrl/Cmd + Enter` to insert into the note.
- **Math keyboard.** An on-screen keyboard for fractions, roots, integrals, Greek letters and symbols.
- **Scan formulas into LaTeX.** Draw a box around a formula anywhere in Obsidian, such as a PDF you have open, or scan a screenshot from your clipboard. Uses the MathLive cloud scanner or your own self-hosted one.
- **Find a formula.** Search thousands of formulas from every science by name, by what they do, in your language, or by a bit of LaTeX, and insert one in a click. Free, no account needed. If the library doesn't have it, **Write it with AI** writes it for one credit.
- **Draw a formula.** Write it by hand on a drawing pad, or pair your phone or tablet once with a QR code and draw on it any time: what you draw goes into the formula you have open. You see the formula as you draw. Uses the MathLive cloud scanner.
- **Turn PDFs into notes.** Convert lecture slides, papers or scanned handwritten notes into a Markdown note, with every formula as editable LaTeX. Uses the MathLive cloud scanner.
- **Magic edit.** Pick Magic edit in ✨ AI fill, next to a formula or in the editor window, and type or say what to change, like "square the denominator" or "make it a cube root". An AI rewrites the formula, and Undo puts it back. Uses the MathLive cloud scanner.
- **Tables with lines.** Right-click a formula and pick **Insert array…** to set the columns and their lines, or **Insert table** for synthetic division or tabular integration by parts. Type `\hline` in a row, or right-click the row, to add a horizontal line.
- **Quick Latex shorthands.** Type `al` and Space for `\alpha`, `sq` for a square root, or your own shorthands, in the visual editor and in typed LaTeX. Imports your Quick Latex shortcuts and works alongside Latex Suite.
- **Works on phones and tablets.** The same editor and math keyboard run in Obsidian for iOS and Android. Scan a formula from a photo, either a new one from the camera or one from your library, or scan an image that is already in your note.
- **Stays out of the way.** Each formula has two small buttons: ✨ AI fill (with Magic edit) and ⤢ Expand. Everything is still plain LaTeX in your Markdown files.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/danzilberdan/obsidian-mathlive/master/docs/images/menu-dark.png">
    <img src="https://raw.githubusercontent.com/danzilberdan/obsidian-mathlive/master/docs/images/menu-light.png" alt="The ✨ menu of a formula: scan clipboard image, scan from screen" width="820">
  </picture>
</p>

## Installation

1. In Obsidian, open **Settings → Community plugins** and turn on community plugins if you haven't yet.
2. Click **Browse**, search for **MathLive**, then click **Install** and **Enable**.

Or open [MathLive in Obsidian](https://obsidian.md/plugins?id=mathlive) directly. MathLive works in Obsidian 1.1.0 or newer, on desktop and on mobile (iPhone, iPad and Android).

## Getting started

**Your first scan (no account needed).** Open a PDF, slide or web page next to your note, put the cursor where the formula should go, click ✨ in the left ribbon and pick **Scan formula from screen**, then drag a box around the formula. Or copy a screenshot of a formula, add a `$$` block in your note, click it, and pick **Scan clipboard image** from its ✨ menu. Your first 3 cloud scans are trial credits, no sign-in required. The result lands in your note as editable LaTeX; click it to fix anything visually. After the trial, click **Connect** in **Settings → MathLive** and sign in with Google to get 10 free credits, topped up to 5 every month.

**Edit a formula in your note.** Write `$x^2$` or a `$$` block in Live Preview and click it. Type to edit, use the arrow keys to move in and out of the formula, click ✨ to fill it in from a screenshot, or ⤢ to expand it into the editor window. ✨ also opens the guide, which shows everything MathLive can do.

**Switch a formula between inline and full-line.** Click ✨ next to it and pick **Make it full-line math** or **Make it inline math**. Your edits come along.

**Use the editor window.** Open the command palette (`Ctrl/Cmd + P`) and run **MathLive: Add inline math** or **MathLive: Add full-line math**. If you selected a formula first, the editor window opens with it. Click **Insert** or press `Ctrl/Cmd + Enter` to put it in your note.

**Set a hotkey.** If you write math often, assign hotkeys to the commands in **Settings → Hotkeys**.

**New to LaTeX?** Click **?** in the editor window, or **Help: how to…** in the ✨ menu, and ask things like "how do I write a fraction" or "make a matrix". You get the answer right there, with a link to the exact section of the [MathLive docs](https://mathlive.io/mathfield/). The search runs on your device, so it works offline and sends nothing anywhere.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/danzilberdan/obsidian-mathlive/master/docs/images/editor-window-dark.png">
    <img src="https://raw.githubusercontent.com/danzilberdan/obsidian-mathlive/master/docs/images/editor-window-light.png" alt="The MathLive editor window with the math keyboard open" width="820">
  </picture>
</p>

## Coming from Quick Latex or Latex Suite?

MathLive keeps your typing habits and adds a visual editor and formula scanning on top.

- **Quick Latex users.** If Quick Latex was ever set up in your vault, MathLive offers once to import your shorthands. You can also turn on **Quick Latex shorthands** in Settings → MathLive (al → α, sq → √, bb → \mathbb and the rest of Quick Latex's defaults), add your own in Quick Latex's `key:::LaTeX;` format, or click **Import from Quick Latex**. In a formula, type a shorthand and press Space.
- **Latex Suite users.** Keep it. MathLive's shorthands work in its visual editor, and when Latex Suite (or Quick Latex) is on, MathLive leaves typed LaTeX between `$` signs to it, so nothing expands twice. **Shorthands in typed LaTeX** in the settings changes this.

## Scanning formulas

**From the screen.** Open the PDF, slide or image next to your note, put the cursor where the formula should go, and click ✨ in the left ribbon and pick **Scan formula from screen** (or run **MathLive: Scan formula from screen**, which you can give a hotkey). Obsidian steps aside and you drag a box around the formula anywhere on your screen, in Obsidian or in another app such as your browser or slides. Its LaTeX goes into the note at the cursor: as a math block on an empty line, or as inline math in a line of text. Press `Esc` to cancel. The editor window and a formula's ✨ menu have **Scan from screen** too, which adds the scan to that formula. On macOS, scanning other apps needs Screen Recording access for Obsidian; until then scans stay inside Obsidian's window and MathLive shows you where to turn it on. To always scan inside Obsidian only, turn off **Scan other apps** in the settings.

**From the clipboard.** Copy a screenshot of a formula, for example from another app or handwritten notes, then choose **Scan clipboard image** from ✨ AI fill in the editor window or next to a formula.

**From a photo.** On a phone or tablet, tap ✨ next to a formula, or in the editor window, and pick **Scan a photo**. Your device's image picker opens, where you can take a picture of a textbook or whiteboard or choose one from your photos. To put the formula in the note at the cursor, pick **Scan a photo** from ✨ in the ribbon, or run **MathLive: Scan formula from a photo**. On a computer, the same command scans an image file.

**From an image in your note.** Run **MathLive: Scan formula from an image in this note**, or right-click (on a phone, long-press) the line with the image and pick **Scan this image with MathLive**. The formula goes under the image as a math block. An image file's menu in the file list has **Scan formula with MathLive** too.

Check the result and fix anything the scanner got wrong.

## Finding a formula

Put the cursor where the formula should go and run **MathLive: Find a formula** (or right-click in the note, or choose **Find a formula** from ✨ in the left ribbon, a formula's ✨ menu or the editor window). Type its name ("ideal gas law"), what it does ("energy of a moving object"), its name in your language ("Satz des Pythagoras"), or part of it in LaTeX (`E=mc^2`). Press `Enter` to insert the highlighted formula: as a math block on an empty line, as inline math in a line of text, or into the formula you opened it from. If you selected some words first, the search starts with them.

Searching is free and needs no account. The library comes from [Wikidata](https://www.wikidata.org)'s formulas, with clean LaTeX, names, variables and descriptions written and checked with AI, and it grows from the searches that find nothing. When nothing fits, the last choice is **✨ Write it with AI**: Claude writes the formula for one credit, charged only when it comes back as valid LaTeX (free on paid plans).

## Drawing a formula

Put the cursor where the formula should go, click ✨ in the left ribbon and pick **Draw formula** (or run **MathLive: Draw formula**). The editor window and a formula's ✨ menu have **Draw formula** too, which adds the drawing to that formula. Write the formula on the pad with your mouse, pen or finger; a moment after you lift the pen, the formula appears under the pad, where you can still fix it. It uses one credit when MathLive first reads the formula, which also covers redrawing it a few times; **Insert** puts it in the note for free. Reading the drawing while you draw is free.

To draw on a phone or tablet instead, scan the QR code beside the pad with its camera, once. A drawing page opens in its browser, with nothing to install and no sign-in, and the phone stays paired with this Obsidian: across formulas, notes and restarts, until you unpair it. From then on, draw on the phone whenever Obsidian is open and tap **Insert**: the formula goes into the formula you're editing, or into your note at the cursor as a new one (with the Draw formula window open, into that window's formula, and you see it there as you draw). To get back to the drawing page later, open `mathlive.danz.blog/draw` on the phone, or add the page to its home screen. The page shows whether Obsidian is open; while it's closed, Insert waits and nothing is charged. Only the first browser to open a code can use it, and pairing a new phone replaces the one before. To pair a phone without opening Draw formula, or to unpair it, use **Draw on your phone** in MathLive's settings, or **Unpair** on the phone. With **Self-hosted scanner** on, the pad is read by your scanner and there is no QR code.

## Converting a PDF to notes

Open a PDF and click **Convert to notes** at its top right. You can also click ✨ in the left ribbon and pick **Convert a PDF to notes**, or right-click a PDF in the file list. Pick the pages you want and click **Convert**. MathLive reads the pages one by one into a new note next to the PDF: text as Markdown, formulas as `$...$` and `$$...$$` you can edit, and a link back to each page of the PDF. The note fills in as pages finish. You can close the window; MathLive tells you when it's done.

On the free plan each page uses one credit. Paid plans include a number of pages each month (500 on Monthly, 300 on Lifetime), and you can buy more pages when you need them. Blank pages and pages that can't be read are free. Before converting, MathLive shows how many pages you have left; if the PDF is longer, it converts the first pages that fit and you can get more pages for the rest. A page that can't be read gets a warning in the note, and **Retry failed pages** fills it in later. Your self-hosted scanner can do this too if it answers `/pages/` the way the MathLive scanner does.

You can scan with either of these:

| | Cloud scanner | Self-hosted scanner |
| --- | --- | --- |
| Setup | None for your first 3 credits. Then click **Connect** in **Settings → MathLive** (or when a scan asks), sign in with Google in your browser, and Obsidian connects by itself | Run a compatible server such as [LaTeX-OCR](https://github.com/lukas-blecher/LaTeX-OCR), then turn on **Self-hosted scanner** |
| Cost | 3 trial credits, then 10 free credits per account and a top-up to 5 each month (each scan, drawn formula or magic edit uses one), or a paid plan for unlimited use | Free |
| Best for | Most people | People already comfortable running local services |

The self-hosted scanner uses `http://localhost:8502` unless you set another address in **Self-hosted scanner address**.

## Pricing

The editor is free. You only pay for the cloud scanner, and only if you want more than the free credits.

| Plan | Price | What you get |
| --- | --- | --- |
| Free | $0 | Full visual editor and math keyboard, formula search with no account, 3 trial credits, then 10 free credits per account topped up to 5 each month. Unlimited scanning with your own self-hosted server. |
| Yearly | $39/year | Unlimited scans, drawings and Magic edits (fair use, about 20 requests/minute), plus 500 PDF pages/month converted to notes. |
| Lifetime | $69 once | Unlimited scans, drawings and Magic edits for life, plus 300 PDF pages/month. |

Each scan, drawn formula, Magic edit or AI-written formula uses one credit when it runs; on the free plan each PDF page uses one credit. Failed attempts and blank pages never count. Prices are in US dollars, tax/VAT added at checkout, payments processed by Polar. Current plans and checkout: [mathlive.danz.blog/pricing](https://mathlive.danz.blog/pricing).

## MathLive vs Mathpix and chatbots

MathLive is built for one job: getting equations into Obsidian notes and editing them there. If you live in Obsidian, that means no screenshot → browser → copy → paste → fix-the-delimiters loop: the scan lands in your note as `$...$`/`$$...$$`, and the visual editor is right there to correct it.

Honestly, where others win:

- **Mathpix** is the better tool for heavy document conversion outside Obsidian: large PDF quotas, DOCX/PPTX conversion, and a developer API for batch pipelines. If you convert hundreds of pages a month or need programmatic OCR, use Mathpix.
- **ChatGPT/Claude/Gemini vision** costs nothing extra if you already pay for it, and is fine for a one-off formula. The trade-off is the round-trip out of your note, output that may use `\(...\)` delimiters Obsidian doesn't render, and no visual editor to fix mistakes in place.
- **Free OCR plugins** (local models, bring-your-own API key) cost nothing and keep images on your machine, at the price of setup and reliability. MathLive's self-hosted mode is there if you want that route with this editor.

## FAQ

**Is MathLive free?** The visual editor, math keyboard and formula search are free, open source (MIT) and need no account. Cloud scanning, drawing, Magic edit and PDF-to-notes use credits: 3 trial credits, then 10 free per account topped up to 5 monthly, or a paid plan for unlimited use. Self-hosted scanning is free.

**Do I need an account?** Only for cloud scanning after the 3 trial credits. Connecting is one click: sign in with Google in your browser and Obsidian connects by itself. The editor and self-hosted scanning never need an account.

**What happens to images I scan?** The image you choose is sent over an encrypted connection to MathLive's scanner, which passes it to an AI vision model and returns LaTeX. MathLive does not store your images, drawings, recordings, PDF pages or the formulas that come back, and does not use your data to train AI models. A record that a scan happened (time, size, success, model, cost) is kept to count credits and keep the service reliable. Details: [privacy policy](https://mathlive.danz.blog/privacy) and [Disclosures](#disclosures) below.

**Does it track me or show ads?** No. The plugin has no analytics or tracking and shows no ads. It only connects to the internet when you start a scan, draw, Magic edit, PDF conversion, formula search or Connect.

**Can I keep everything on my own machine?** Yes. Point MathLive at a compatible self-hosted scanner (for example [LaTeX-OCR](https://github.com/lukas-blecher/LaTeX-OCR)) and scans never leave your computer. The editor itself always runs locally in Obsidian.

**What if the scanner gets a formula wrong?** Click the result and fix it in the visual editor — that's the point of landing in your note as editable LaTeX rather than an image. Check results before you rely on them, especially dense handwriting.

**Does it work on mobile?** Yes, in Obsidian for iOS and Android: edit with the math keyboard, scan a photo from the camera or your library, or scan an image already in your note. You can also pair your phone by QR code and draw formulas on it into desktop Obsidian.

**I already use Latex Suite / Quick Latex. Do I have to switch?** No. Keep Latex Suite for fast typing; MathLive adds scanning and visual editing, imports Quick Latex shorthands, and leaves typed LaTeX to your typing plugin so nothing expands twice.

## Settings

| Setting | What it does |
| --- | --- |
| Account | Connect or disconnect your MathLive account, see who you're connected as and how many credits are left |
| API key (Advanced) | Paste a key from your account page instead of connecting |
| Self-hosted scanner, Self-hosted scanner address (Advanced) | Send scans to your own server instead |
| Enable inline editor mode | Turn formulas in the note into editors |
| Enable inline / block math widgets | Choose which formulas get an editor |
| Hide rendered inline / block math | Show only the editor, without Obsidian's rendered math next to it |
| Update inline widgets immediately | Write changes into the note as you type, or when the formula loses focus |
| Arrow key navigation between editor and widgets | Move the cursor into and out of formulas with the arrow keys |
| Edit only the formula at the cursor | Keep formulas drawn like the rest of the note, and show the editor only for the formula with the cursor in it |
| Quick Latex shorthands, Your shorthands | Turn short letter codes into LaTeX when you press Space in a formula; import them from Quick Latex |
| Shorthands in typed LaTeX | Also expand shorthands in LaTeX typed between `$` signs (Automatic: only when Quick Latex and Latex Suite are off) |

## Disclosures

Obsidian asks plugins to state the following up front.

- **Payment.** The visual editor and formula search are free. Cloud scanning, drawing and Magic edit use credits: 3 trial credits, then 10 free credits per account and a top-up to 5 each month, with each action using one credit when it runs; unlimited use requires a paid plan from [mathlive.danz.blog](https://mathlive.danz.blog). Self-hosted scanning is free.
- **Account.** After 3 trial credits, cloud scanning requires a MathLive account (sign-in with Google). The editor and self-hosted scanning need no account.
- **Network use.** The plugin only connects to the internet for cloud scanning and finding formulas, and only after you start a scan, search for a formula or click Connect:
  - `https://mathlive.danz.blog/ocr/trial` gives a trial key on your first cloud scan when you have none.
  - `https://mathlive.danz.blog/ocr/predict/` receives the image you chose to scan, with your key, and returns LaTeX.
  - `https://mathlive.danz.blog/ocr/edit` receives a formula you chose to Magic edit with your typed instruction or your voice recording, with your key, and returns the new formula.
  - `https://mathlive.danz.blog/ocr/pages/` receives a picture of each PDF page you chose to convert, with your key, and returns the page as Markdown.
  - Draw formula opens a drawing session at `https://mathlive.danz.blog/ocr/draw/sessions` with your key and sends each drawing there to be read. The QR code is made on your computer and links the phone to `https://mathlive.danz.blog/draw/...`. While a phone is paired, the plugin keeps one request open there at a time (from `https://mathlive.danz.blog/ocr/draw/sessions/<id>/wait`), so the phone's formulas reach you while Obsidian is open; unpair it to stop. The server keeps only fingerprints of the keys of a pairing, and the kind of phone (such as "iPhone"), never what you draw.
  - `https://mathlive.danz.blog/ocr/formulas/search` receives what you type in **Find a formula**, without your key, and returns matching formulas. It always goes to MathLive's server, also with **Self-hosted scanner** on. The server keeps the text of searches that found nothing (without your key or address) for 180 days, to add the missing formulas.
  - `https://mathlive.danz.blog/ocr/formulas/write` receives your search text, with your key, when you choose **Write it with AI**, and returns the formula. Claude by Anthropic writes it.
  - `https://mathlive.danz.blog/ocr/access-status` is checked with your key to show your account, credits left, and pages left before converting a PDF.
  - Connecting opens `https://mathlive.danz.blog/connect` in your browser with this device's name (your vault's name and operating system). While you approve, the plugin asks `https://mathlive.danz.blog/ocr/connect/claim` every 2 seconds for up to 10 minutes. Disconnecting tells `https://mathlive.danz.blog/ocr/connect/forget` to delete this device's key.
  - Requests to MathLive's scanner also say what kind of device sent them (such as iPhone, Android or macOS), the plugin's version, and where a scanned image came from (clipboard, screen, photo, an image in the note, or a drawing), so we can tell which devices and features need work. These are logged with the scan, never with what was scanned.
  - With `Self-hosted scanner` on, scans go to the address you set (by default `http://localhost:8502`) instead of MathLive's servers.
- **Clipboard.** The plugin reads your clipboard only when you click a scan button, to get the image you copied.
- **Camera and photos.** **Scan a photo** opens your device's own image picker, which offers the camera on phones; the plugin never opens the camera itself. Only the photo you pick is sent to the scanner. **Scan formula from an image in this note** reads only the image you choose.
- **Microphone.** The plugin uses the microphone only while you record a Magic edit, from clicking the mic until you click it again (at most a minute). A recording that stays silent is not sent. The server turns the recording into text, then forgets it.
- **Screen.** Scanning from the screen takes a picture only when you start it: of the Obsidian window, or of the whole screen when you scan from another app. Only the box you draw is sent to the scanner; the rest of the picture never leaves your computer.
- **Data.** The scan server turns the image (or drawing) into LaTeX (or a PDF page into Markdown) and does not keep the image; Magic edit's formula, instruction and recording aren't kept either. Your account stores your email, your keys (with each connected device's name), your scan count and when a key was last used. A trial stores only a key and a one-way fingerprint of your IP address, to limit trials per network. Server logs record requests and errors to keep the service running.
- **No telemetry or ads.** The plugin does not track how you use it and shows no ads. A welcome window shows once after installing.

## Contributing

Bug reports, ideas and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to report a bug or build the plugin locally, and [SECURITY.md](SECURITY.md) to report a security issue privately. Every change runs an automated test suite in a real Obsidian app.

If MathLive saves you time, a ⭐ on this repository helps other people find it, and you can [buy me a coffee](https://www.buymeacoffee.com/danzilberdan).

## Acknowledgements

- [MathLive](https://github.com/arnog/mathlive) by Arno Gourdol, the math editor this plugin is built on
- [LaTeX-OCR](https://github.com/lukas-blecher/LaTeX-OCR) by Lukas Blecher, for self-hosted scanning
- [QR Code Generator](https://github.com/kazuhikoarase/qrcode-generator) by Kazuhiko Arase (MIT), for Draw formula's QR code

## License

[MIT](LICENSE) © Dan Zilberman
