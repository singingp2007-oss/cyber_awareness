# SIGNAL:// — Cybersecurity Awareness Landing Page

A single-page site with a "declassified case file" theme: headlines reveal
themselves out of black redaction bars as you scroll, threats are presented
as case files you can expand, and there's a self-scoring security checkup.

## Files
- `index.html` — page structure and content
- `styles.css` — all styling, colors, layout, responsiveness
- `script.js` — theme toggle, mobile menu, scroll reveal, quiz, FAQ accordion, form

## Features included
1. Responsive layout (mobile + desktop, hamburger menu under 680px)
2. Scroll-triggered "redaction reveal" animation (signature visual effect)
3. Interactive security self-assessment quiz with a scored result
4. Expandable FAQ accordion
5. Light/dark theme toggle (remembers your choice)
6. Contact/newsletter form with front-end validation and confirmation message

## How to view it locally (no coding needed)
1. Download all three files (`index.html`, `styles.css`, `script.js`) into
   the **same folder**.
2. Double-click `index.html`. It opens directly in your browser — that's it,
   no installation required.

## How to edit it
Open the files in any text editor (VS Code, Notepad++, even Notepad). Text
in `index.html` is the copy; colors and spacing are in `styles.css`.

## How to deploy it for free (bonus points)

### Option A: GitHub Pages (most common for this kind of task)
1. Create a free GitHub account at github.com if you don't have one.
2. Click "New repository", name it something like `cyber-awareness-page`,
   keep it public, and create it.
3. On the repo page, click "Add file" → "Upload files", then drag in
   `index.html`, `styles.css`, and `script.js`. Commit the changes.
4. Go to the repo's **Settings** tab → **Pages** (left sidebar).
5. Under "Branch", choose `main` and folder `/root`, then Save.
6. Wait about a minute, then refresh — GitHub will show you a live URL like
   `https://yourusername.github.io/cyber-awareness-page/`.

### Option B: Netlify (drag-and-drop, no GitHub needed)
1. Go to app.netlify.com and sign up for free.
2. Look for "Add new site" → "Deploy manually".
3. Drag your project folder (with all 3 files) onto the upload area.
4. Netlify gives you a live URL in seconds.

### Option C: Vercel
1. Go to vercel.com, sign up, click "Add New Project".
2. Since this isn't a GitHub repo yet, the simplest path is to first push it
   to GitHub (Option A steps 1–3), then import that repo into Vercel — it
   auto-detects static sites and deploys instantly.

Once deployed, submit both:
- The GitHub repository link
- The live deployed link (GitHub Pages / Netlify / Vercel URL)
