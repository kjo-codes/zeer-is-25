# 25 Days

A birthday countdown for Zeer. Twenty-five sealed envelopes running
**31 July → 24 August 2026**, one per day. Each opens into a love note and a
beautiful word to adopt. The last one opens into a full-screen birthday reveal
with confetti.

The calendar reads the visitor's own clock, so envelopes unlock on their own as
the month goes on. Once it's deployed you never have to touch it again.

---

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173. Changes to `src/data.js` show up instantly —
no restart needed.

## Write your messages

Everything you'll want to change is in **`src/data.js`**, and nothing else.
His name, age, the dates and the footer are already set at the top of that file.

Work down the 25 entries. Each one is marked `draft: true` — that's my starter
text, meant to be rewritten in your voice. When you've made one yours, change
it to `draft: false`.

While `npm run dev` is running, any entry still marked as a draft shows a small
`draft` badge on its envelope, so you can see at a glance what's left. **That
badge only exists in dev — it never appears on the deployed site.**

The 25 words and definitions are already written, but swap any that don't feel
like you two.

### A note on numbering

Each entry's `day` is its **position in the countdown (1–25)**, not a calendar
date. Day 1 is 31 July, day 25 is his birthday. The real date is worked out
from `CONFIG.startDate`, so if you ever shift the start date, nothing needs
renumbering.

A few drafts lean on where they sit in the run — day 8 says "one week in", day
13 says "halfway", day 21 says "four days". If you reorder entries, those
references are the ones to re-check.

### Seeing days that haven't unlocked yet

Add `?preview` to the URL — `http://localhost:5173/?preview` — and every
envelope unlocks so you can proofread all 25. This works on the live site too,
so don't send *him* that version of the link.

---

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and publishes on every
push to `main`. It works out the correct base path on its own, so it's fine
whether your repo is `some-repo` or `yourname.github.io`.

**1. Create an empty repo on GitHub.** Don't add a README or .gitignore —
this folder already has them.

**2. Push this folder:**

```bash
git init
git add .
git commit -m "25 days"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

**3. Turn Pages on.** In the repo: **Settings → Pages → Build and deployment
→ Source**, choose **GitHub Actions**. This step matters — without it the
workflow builds but has nowhere to publish.

**4. Wait for the green tick** on the **Actions** tab. Your site is then at
`https://YOUR-USERNAME.github.io/YOUR-REPO/`.

After that, any edit you push to `main` redeploys within a minute or two.

> If the repo is private, Pages needs a paid plan. A public repo is the free
> route — but remember the messages are then readable by anyone who finds the
> URL, including in the repo itself.

---

## Notes

- **Timezone.** Unlocking follows whatever clock the visitor's device is set
  to. If Zeer is in a different timezone to you, his day 5 arrives when *his*
  phone says 4 August.
- **The countdown** targets midnight at the start of 24 August 2026 — the same
  moment the final envelope unlocks.
- **Changing dates.** `startDate` and `birthday` are at the top of `data.js`.
  Months are zero-indexed, so July is `6` and August is `7`.
- **Which days he's opened** is remembered in his browser's local storage.
  Clearing site data resets the little gold marks; nothing else is affected.
- Respects `prefers-reduced-motion` — animation drops away for anyone who's
  asked their system for less of it.

## Layout

```
src/
  data.js              ← the only file you need to edit
  App.jsx              lock/unlock logic, which card opens
  hooks.js             countdown tick, midnight rollover
  styles/index.css     all styling
  components/
    Backdrop.jsx       drifting gradients, grain, petals
    Countdown.jsx      the four timer tiles
    DayTile.jsx        one envelope
    Letter.jsx         a day's note + word
    Finale.jsx         the 25th
    Confetti.jsx       canvas confetti
    WordEntry.jsx      the dictionary block
```
