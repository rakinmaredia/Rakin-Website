# Analytics Quick Start

## 🚀 Fastest Setup (Plausible - Recommended)

### For Next.js:

1. Create `site-next/.env.local`:
```bash
NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=rakinmaredia.com
```

2. Sign up at https://plausible.io and add your domain

3. Restart dev server: `npm run dev`

**Done!** Analytics will start tracking.

---

### For Single-File HTML:

1. Sign up at https://plausible.io and add your domain

2. Open `index.html` and uncomment this line (around line 1652):
```html
<script defer data-domain="rakinmaredia.com" src="https://plausible.io/js/script.js"></script>
```

3. Replace `rakinmaredia.com` with your actual domain

**Done!** Analytics will start tracking.

---

## 📊 Alternative: Google Analytics

### For Next.js:

1. Get your GA4 Measurement ID (format: `G-XXXXXXXXXX`)

2. Create `site-next/.env.local`:
```bash
NEXT_PUBLIC_ANALYTICS_PROVIDER=google
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

3. Restart dev server

### For Single-File HTML:

1. Get your GA4 Measurement ID

2. Open `index.html` and uncomment the Google Analytics section (around line 1658)

3. Replace `G-XXXXXXXXXX` with your actual ID

---

## ✅ What's Included

- ✅ Privacy-friendly (respects Do Not Track)
- ✅ Opt-out support
- ✅ IP anonymization (Google Analytics)
- ✅ No cookies (Plausible)
- ✅ Lightweight (~1KB)

---

## 📖 Full Documentation

See `ANALYTICS_SETUP.md` for detailed instructions, troubleshooting, and privacy features.

