# Sethu — landing page

This is the complete, ready-to-deploy Sethu landing page. You do **not**
need to install or run anything on your computer. Everything below happens
in a web browser.

---

## What you're deploying

A single landing page: the hero, the story, the four services, and an
email signup that collects interested people. No login, no accounts —
just the site and a way for people to raise their hand.

---

## Step 1 — Put this on GitHub

1. Go to **github.com** and sign in (or create a free account).
2. Click the **+** (top right) → **New repository**.
3. Name it **sethu**. Leave everything else as-is. Click **Create repository**.
4. On the new repo page, click **"uploading an existing file"**.
5. Drag in **all the files in this folder** — including the `src` folder.
   - Important: do NOT upload the `node_modules` folder if you see one.
     (The `.gitignore` file handles this, but skip it if asked.)
6. Click **Commit changes**.

## Step 2 — Deploy on Vercel

1. Go to **vercel.com** → **Sign up** → choose **Continue with GitHub**.
2. Click **Add New… → Project**.
3. Find **sethu** in the list → **Import**.
4. Vercel auto-detects Vite/React. Don't change any settings. Click **Deploy**.
5. Wait ~1 minute. You'll get a live URL like **sethu.vercel.app**.
   Your site is live on the internet.

## Step 3 — Connect your GoDaddy domain

1. In your Vercel project: **Settings → Domains**.
2. Type your domain (e.g. `getsethu.com`) → **Add**.
3. Vercel shows you DNS records — usually:
   - an **A record** →  `76.76.21.21`
   - a **CNAME** (for `www`) → `cname.vercel-dns.com`
   (Use the exact values Vercel shows you; they can change.)
4. In another tab, log in to **GoDaddy** → your domain → **DNS / Manage DNS**.
5. Update the **A record** ("@") to the value Vercel gave you.
   Add/So update the **CNAME** ("www") to the value Vercel gave you.
   Save.
6. Back in Vercel, it will verify automatically (can take a few minutes
   to a few hours). The secure padlock (HTTPS) is added for free.

Done — type your domain and your Sethu page loads.

---

## Getting signups emailed to you (optional, later)

Open `src/Landing.jsx`. Near the top there's a line:

```
const FORMSPREE_ID = "";
```

Follow the note at the very bottom of that same file: create a free
Formspree form, paste its ID between the quotes, and re-deploy. After
that, every signup is emailed to you automatically.

---

## If something doesn't work

- **Vercel build failed?** Make sure you uploaded the `src` folder and
  `package.json` — those are the essential ones.
- **Domain not loading after an hour?** Double-check the A record value
  in GoDaddy matches exactly what Vercel shows.
