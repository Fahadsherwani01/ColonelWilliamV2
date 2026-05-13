# Deploy Guide — Colonel Williams Resort

This guide walks you from this folder on your computer to a **live website on
the internet** in about 10 minutes. Total cost: $0 (Vercel free tier handles
this load with room to spare).

---

## Overview

1. **Push to GitHub** (so Vercel can read your code) — 3 min
2. **Deploy on Vercel** (free hosting + auto HTTPS) — 3 min
3. **Configure email** (so the reservation form actually sends) — 2 min
4. **(Optional) Point your domain** `colonelwilliamsresort.com` at it — 2 min

---

## Prerequisites

- [Node.js 18+](https://nodejs.org) installed
- A [GitHub account](https://github.com/signup) (free)
- A [Vercel account](https://vercel.com/signup) — sign in with your GitHub
- (Optional) Access to your domain's DNS settings

---

## Step 1 — Push the project to GitHub

### 1a. Create an empty repo on GitHub

1. Go to https://github.com/new
2. Repository name: **`colonel-williams-resort`** (or anything you like)
3. Leave it **Public** or **Private** — your choice
4. **Do not** add a README, .gitignore, or license (we already have those)
5. Click **Create repository**
6. Copy the repo URL — it looks like `https://github.com/YOUR-USERNAME/colonel-williams-resort.git`

### 1b. Push from your computer

Open **PowerShell** or **Command Prompt** in the project folder:

```powershell
cd C:\Users\fahad\Documents\Claude\Projects\ColonelWilliam

git init
git add -A
git commit -m "Initial commit: Colonel Williams Resort site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/colonel-williams-resort.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

If git asks you to authenticate, use your GitHub username and a
[**Personal Access Token**](https://github.com/settings/tokens) (not your password).
Or install [GitHub CLI](https://cli.github.com) and run `gh auth login`
once — it handles auth seamlessly.

> If you don't have git installed, get it from https://git-scm.com/download/win.

Refresh your GitHub repo page — you should see all the files.

---

## Step 2 — Deploy on Vercel

1. Go to https://vercel.com/new
2. Click **Import** next to your `colonel-williams-resort` repo.
   (If you don't see it, click **Adjust GitHub App Permissions** and grant access.)
3. Vercel auto-detects Next.js — leave all the build settings at their defaults.
4. **Before clicking Deploy**, expand **Environment Variables** and add these
   (one row each, name on left, value on right):

   | Name           | Value                                          |
   | -------------- | ---------------------------------------------- |
   | `SMTP_HOST`    | `smtp.gmail.com`                               |
   | `SMTP_PORT`    | `587`                                          |
   | `SMTP_SECURE`  | `false`                                        |
   | `SMTP_USER`    | your sender Gmail address                      |
   | `SMTP_PASS`    | your Gmail **App Password** (see Step 3)       |
   | `MAIL_TO`      | `info@colonelwilliamsresort.com`               |
   | `MAIL_FROM`    | `Colonel Williams <your-sender@gmail.com>`     |

   (You can also fill these in later under Project → Settings → Environment
   Variables and redeploy.)

5. Click **Deploy**. Wait ~90 seconds.
6. You'll get a URL like `colonel-williams-resort.vercel.app` — your site is live.

---

## Step 3 — Configure email (so the reservation form works)

The form on `/reservation` posts to `/api/reservation`, which uses Nodemailer
to email submissions. The easiest free way:

### Using Gmail (recommended)

1. Use any Gmail account you want to send **from** (it can be your own).
2. Turn on **2-Step Verification** at https://myaccount.google.com/security
3. Generate an **App Password**: https://myaccount.google.com/apppasswords
   - App name: `Colonel Williams Resort`
   - It will give you a 16-character password — copy it.
4. In Vercel → your project → **Settings** → **Environment Variables**:
   - Set `SMTP_USER` to that Gmail address
   - Set `SMTP_PASS` to the 16-character App Password
   - Set `MAIL_TO` to `info@colonelwilliamsresort.com` (the inbox receiving submissions)
5. Click **Save**, then under **Deployments** → click the latest one → **Redeploy**.

### Other SMTP providers

Anything that gives you SMTP credentials works — Microsoft 365, AWS SES,
Mailgun, SendGrid, your own mail server, etc. Just set `SMTP_HOST`, `SMTP_PORT`,
`SMTP_USER`, `SMTP_PASS` accordingly.

### Test the form

Visit `https://YOUR-SITE.vercel.app/reservation`, fill it out, submit.
Check the `MAIL_TO` inbox — you should receive a nicely formatted email
within ~30 seconds.

---

## Step 4 — Point your domain at Vercel (optional)

To make the site live at `https://colonelwilliamsresort.com`:

1. In Vercel → your project → **Settings** → **Domains**
2. Add `colonelwilliamsresort.com` and `www.colonelwilliamsresort.com`
3. Vercel shows you exactly which DNS records to add:
   - An `A` record for the apex (`@`) pointing to `76.76.21.21`
   - A `CNAME` record for `www` pointing to `cname.vercel-dns.com`
4. Go to your domain registrar (likely the same as your hosting at wxperts.co)
   and update DNS — propagation usually takes minutes.
5. Vercel auto-issues a free SSL certificate. Done.

> **Heads up:** if your old site is still on the existing DNS, this swap will
> take it offline. You may want to keep both running briefly by lowering DNS
> TTL first, or by deploying to a temporary subdomain (`new.colonelwilliamsresort.com`)
> to verify everything before swapping.

---

## Step 5 — Replace placeholder photos with the real ones

Your repo currently ships with the generated placeholder photos in
`public/images/`. To replace them with the real photos from the old site:

```powershell
cd C:\Users\fahad\Documents\Claude\Projects\ColonelWilliam
node scripts/download-images.js
git add public/images
git commit -m "Replace placeholders with real photos"
git push
```

Vercel auto-rebuilds on every push — your site updates in ~90 seconds.

---

## After deploying — useful Vercel features

- **Preview deployments**: every git branch gets its own preview URL. Open a
  PR, share the URL, get feedback before merging.
- **Logs**: Project → Deployments → click a deploy → Logs (helpful if the
  reservation form ever fails — you'll see what went wrong).
- **Analytics**: Project → Analytics. Free basic traffic stats.

---

## Updating the site later

Edit text or images locally → commit → push. Vercel rebuilds and ships.

```powershell
git add .
git commit -m "Update room descriptions"
git push
```

Common things to edit:
- `lib/site.ts` — phone, email, rooms, FAQs, testimonials, navigation
- `public/images/` — drop in new photos with the same filenames
- `app/<page>/page.tsx` — the layout of each page

---

## Help

If anything breaks:
- Vercel build failed? Click the failed deploy → check the build log
- Form not sending? Check Vercel logs for the `/api/reservation` route
- Email going to spam? Use a custom sender domain via SES/Resend instead of Gmail
