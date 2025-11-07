# Rakin Maredia - Personal Website

A recruiter-facing personal website optimized for fast loading, ATS-friendliness, and 60-second evaluation. Built in two variants: single-file HTML and Next.js 14.

## 📁 Project Structure

```
.
├── index.html              # Single-file version (inline CSS)
├── robots.txt
├── sitemap.xml
├── manifest.json
├── README.md
├── CHECKLIST.md
├── SECURITY_HEADERS.md
└── site-next/              # Next.js 14 variant
    ├── app/
    │   ├── layout.tsx
    │   ├── page.tsx
    │   ├── globals.css
    │   └── api/contact/route.ts
    ├── components/
    │   ├── Header.tsx
    │   ├── Footer.tsx
    │   ├── Hero.tsx
    │   ├── Highlights.tsx
    │   ├── Projects.tsx
    │   ├── ProjectCard.tsx
    │   ├── Experience.tsx
    │   ├── Skills.tsx
    │   ├── Coursework.tsx
    │   ├── Awards.tsx
    │   ├── Contact.tsx
    │   └── Chip.tsx
    ├── public/
    │   └── assets/
    │       └── og-image.png (to be added)
    ├── package.json
    ├── tsconfig.json
    ├── tailwind.config.ts
    └── postcss.config.mjs
```

## 🚀 Quick Start

### Single-File Version

1. Open `index.html` in a browser
2. Deploy to any static hosting (GitHub Pages, Netlify, Vercel)

### Next.js Version

```bash
cd site-next
npm install
npm run dev
```

Visit `http://localhost:3000`

## 📦 Deployment

### GitHub Pages

1. **Single-file version:**
   - Push `index.html` and supporting files to a GitHub repository
   - Go to Settings → Pages
   - Select source branch (usually `main`)
   - Your site will be available at `https://username.github.io/repository-name`

2. **Next.js version:**
   - Build: `npm run build`
   - Export: Add `output: 'export'` to `next.config.js`
   - Push the `out/` folder to GitHub Pages

### Netlify

1. **Single-file:**
   - Drag and drop the folder containing `index.html` to Netlify
   - Or connect your GitHub repo

2. **Next.js:**
   - Connect your GitHub repository
   - Build command: `npm run build`
   - Publish directory: `.next` (or `out` if using static export)

### Vercel (Next.js)

```bash
cd site-next
npm install -g vercel
vercel
```

## ⚙️ Configuration

### Update Formspree ID

1. **Single-file (`index.html`):**
   - Find: `action="https://formspree.io/f/YOUR_FORM_ID"`
   - Replace `YOUR_FORM_ID` with your Formspree form ID

2. **Next.js (`components/Contact.tsx`):**
   - Find: `fetch("https://formspree.io/f/YOUR_FORM_ID", ...)`
   - Replace `YOUR_FORM_ID` with your Formspree form ID

### Replace Résumé File

1. Add your PDF to the root directory: `Rakin_Maredia_Resume.pdf`
2. All links will automatically point to this file

### Add Profile Photo

1. **Single-file version:**
   - Add your photo to the root directory: `profile-photo.jpg`
   - Recommended size: 400x400px or larger (square)
   - The image will be automatically cropped to a circle

2. **Next.js version:**
   - Add your photo to: `site-next/public/profile-photo.jpg`
   - Recommended size: 400x400px or larger (square)
   - The image will be automatically cropped to a circle

### Update Personal Information

**Single-file:** Edit `index.html` directly

**Next.js:** Update these files:
- `components/Hero.tsx` - Hero section content
- `components/Highlights.tsx` - Highlights bullets
- `components/Projects.tsx` - Project data
- `components/Experience.tsx` - Experience data
- `app/layout.tsx` - Schema.org JSON-LD and metadata

### Custom Domain & HTTPS

1. **Netlify:**
   - Domain settings → Add custom domain
   - Netlify automatically provisions SSL

2. **GitHub Pages:**
   - Settings → Pages → Custom domain
   - Add CNAME file with your domain
   - Enable "Enforce HTTPS"

3. **Vercel:**
   - Project Settings → Domains → Add domain
   - Automatic SSL via Let's Encrypt

### Update URLs

Replace `https://rakinmaredia.com` with your actual domain in:
- `index.html` (OpenGraph, Twitter, canonical, Schema.org)
- `sitemap.xml`
- `robots.txt`
- `site-next/app/layout.tsx`

## 🎨 Brand Colors

- Background: `#0b0c0f`
- Surface: `#12141a`
- Border: `#232836`
- Text: `#e6e9ef`
- Accent: `#7cacf8`
- Muted: `#a3a8b3`

## 📊 Analytics

### Plausible (Recommended)

Add to `index.html` before `</body>`:

```html
<script defer data-domain="rakinmaredia.com" src="https://plausible.io/js/script.js"></script>
```

### Google Analytics

Add to `index.html` in `<head>`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🔒 Security Headers

See `SECURITY_HEADERS.md` for recommended headers configuration.

## ✅ Testing Checklist

See `CHECKLIST.md` for comprehensive testing checklist.

## 📝 Performance Targets

- Lighthouse Performance: ≥95
- Time to Interactive: <1.5s on 4G
- Total Transfer: ≤200KB (excluding PDF)

## 🛠️ Development

### Next.js Development

```bash
cd site-next
npm install
npm run dev
```

### Linting

```bash
npm run lint
```

### Build

```bash
npm run build
```

## 📄 License

All rights reserved. Personal website content.

