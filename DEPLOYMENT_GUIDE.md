# Website Deployment Guide

This guide covers multiple ways to publish your website. Choose the option that works best for you.

## Option 1: Vercel (Recommended for Next.js) ⚡

**Best for:** Next.js version, easiest setup, automatic deployments

### Steps:
1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Deploy from terminal**:
   ```bash
   cd site-next
   vercel
   ```
   - Follow the prompts (login/create account if needed)
   - Vercel will automatically detect Next.js
   - Your site will be live at `your-project.vercel.app`

3. **Connect to GitHub** (optional, for auto-deployments):
   - Push your code to GitHub
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-deploy on every push

**Pros:** Free, automatic HTTPS, custom domains, fast CDN, zero config
**Cons:** None really - it's the easiest option

---

## Option 2: Netlify (Great for both versions) 🚀

**Best for:** Both HTML and Next.js versions, drag-and-drop simplicity

### For Single-File HTML:
1. Go to [netlify.com](https://netlify.com) and sign up
2. Drag and drop your entire folder (with `index.html`) onto Netlify
3. Your site is live! Get a URL like `random-name-123.netlify.app`

### For Next.js:
1. **Build your site**:
   ```bash
   cd site-next
   npm run build
   ```

2. **Deploy**:
   - Option A: Drag the `site-next` folder to Netlify
   - Option B: Connect GitHub repo for auto-deployments
   - Option C: Use Netlify CLI:
     ```bash
     npm install -g netlify-cli
     netlify deploy --prod
     ```

**Pros:** Free, easy drag-and-drop, automatic HTTPS, custom domains
**Cons:** Slightly slower than Vercel for Next.js

---

## Option 3: GitHub Pages (Free, simple) 📄

**Best for:** Single-file HTML version, free hosting

### Steps:
1. **Create a GitHub repository**:
   - Go to [github.com](https://github.com) and create a new repo
   - Name it something like `rakin-website` or `portfolio`

2. **Upload your files**:
   ```bash
   cd "/Users/rakinmaredia/Desktop/Rakin Website"
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to your repo on GitHub
   - Settings → Pages
   - Source: Select "main" branch
   - Folder: Select "/ (root)"
   - Save

4. **Your site will be at**: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`

**Note:** For Next.js, you'll need to export as static first (see below)

**Pros:** Free, reliable, easy to update
**Cons:** Only works well for static HTML, slower than Vercel/Netlify

---

## Option 4: Custom Domain Setup 🌐

After deploying, you can add a custom domain:

### Vercel:
1. Go to your project → Settings → Domains
2. Add your domain (e.g., `rakinmaredia.com`)
3. Follow DNS instructions (add CNAME or A records)

### Netlify:
1. Go to Site settings → Domain management
2. Add custom domain
3. Follow DNS setup instructions

### GitHub Pages:
1. Add a `CNAME` file to your repo with your domain name
2. Update DNS records as instructed

**Domain providers:** Namecheap, Google Domains, Cloudflare, etc.

---

## Quick Start Commands

### For Next.js (Vercel - Easiest):
```bash
cd site-next
npm install -g vercel
vercel
```

### For Next.js (Netlify):
```bash
cd site-next
npm run build
# Then drag site-next folder to netlify.com or use CLI
```

### For Single-File HTML (Netlify - Easiest):
1. Go to netlify.com
2. Drag your folder with `index.html` onto the page
3. Done!

### For Single-File HTML (GitHub Pages):
```bash
cd "/Users/rakinmaredia/Desktop/Rakin Website"
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
# Then enable Pages in GitHub repo settings
```

---

## Pre-Deployment Checklist ✅

Before deploying, make sure:

- [ ] Replace `https://rakinmaredia.com` with your actual domain in:
  - `index.html` (OpenGraph, Twitter, canonical URLs)
  - `sitemap.xml`
  - `robots.txt`
  - `site-next/app/layout.tsx`

- [ ] Add your profile photo (`profile-photo.jpg`)
- [ ] Verify all links work (resume, LinkedIn, GitHub)
- [ ] Test the contact form (Formspree should be set up)
- [ ] Check mobile responsiveness
- [ ] Test light/dark mode toggle

---

## Recommended: Vercel for Next.js

**Why Vercel?**
- Made by the Next.js creators
- Zero configuration needed
- Automatic deployments from GitHub
- Free tier is generous
- Fast global CDN
- Automatic HTTPS

**Quick deploy:**
```bash
cd site-next
vercel
```

That's it! Your site will be live in under 2 minutes.

---

## Need Help?

- **Vercel Docs:** https://vercel.com/docs
- **Netlify Docs:** https://docs.netlify.com
- **GitHub Pages Docs:** https://docs.github.com/pages

