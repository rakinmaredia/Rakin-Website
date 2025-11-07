# Analytics Setup Guide

This guide explains how to set up analytics for your website. Two options are available:

## 🎯 Option 1: Plausible Analytics (Recommended)

**Why Plausible?**
- ✅ Privacy-friendly (no cookies, GDPR compliant)
- ✅ Lightweight (~1KB script)
- ✅ Simple dashboard
- ✅ No cookie banners needed
- ✅ Free for personal sites (or $9/month)

### Setup Steps:

1. **Sign up for Plausible**
   - Go to https://plausible.io
   - Create an account
   - Add your domain (e.g., `rakinmaredia.com`)

2. **For Next.js version:**
   - Create a `.env.local` file in `site-next/`:
   ```bash
   NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible
   NEXT_PUBLIC_PLAUSIBLE_DOMAIN=rakinmaredia.com
   ```
   - Restart your dev server

3. **For single-file HTML version:**
   - Open `index.html`
   - Find the analytics section (near `</body>`)
   - Uncomment the Plausible script:
   ```html
   <script defer data-domain="rakinmaredia.com" src="https://plausible.io/js/script.js"></script>
   ```
   - Replace `rakinmaredia.com` with your actual domain

4. **Verify it's working:**
   - Visit your site
   - Check the Plausible dashboard (should show a visitor within 1-2 minutes)

---

## 📊 Option 2: Google Analytics 4

**Why Google Analytics?**
- ✅ Free
- ✅ More detailed data
- ✅ Integration with other Google tools
- ⚠️ Requires privacy policy (GDPR)
- ⚠️ Uses cookies

### Setup Steps:

1. **Create a GA4 Property**
   - Go to https://analytics.google.com
   - Create a new property
   - Get your Measurement ID (format: `G-XXXXXXXXXX`)

2. **For Next.js version:**
   - Create a `.env.local` file in `site-next/`:
   ```bash
   NEXT_PUBLIC_ANALYTICS_PROVIDER=google
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```
   - Replace `G-XXXXXXXXXX` with your actual Measurement ID
   - Restart your dev server

3. **For single-file HTML version:**
   - Open `index.html`
   - Find the analytics section (near `</body>`)
   - Uncomment the Google Analytics script:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXXXX', {
       anonymize_ip: true,
       respect_dnt: true
     });
   </script>
   ```
   - Replace `G-XXXXXXXXXX` with your actual Measurement ID

4. **Add Privacy Policy** (Required for GA4)
   - Create a privacy policy page
   - Mention that you use Google Analytics
   - Link to it in your footer

---

## 🔒 Privacy Features

Both implementations include:

1. **Do Not Track (DNT) Support**
   - Automatically respects browser DNT settings
   - No tracking if user has DNT enabled

2. **Opt-Out Mechanism**
   - Users can opt-out via browser console:
   ```javascript
   localStorage.setItem('analytics-opt-out', 'true');
   ```
   - Or add an opt-out button to your site

3. **IP Anonymization** (Google Analytics)
   - IP addresses are anonymized by default

---

## 🧪 Testing

### Test Analytics is Working:

1. **Plausible:**
   - Visit your site
   - Check Plausible dashboard → should see a visitor

2. **Google Analytics:**
   - Visit your site
   - Open GA4 dashboard → Real-time → should see active users
   - Or use GA Debugger extension

### Test Opt-Out:

1. Open browser console (F12)
2. Run: `localStorage.setItem('analytics-opt-out', 'true')`
3. Refresh page
4. Analytics should not load

### Test Do Not Track:

1. Enable DNT in your browser settings
2. Visit your site
3. Analytics should not load

---

## 📝 Environment Variables (Next.js)

Create `site-next/.env.local`:

```bash
# Choose one:
NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=rakinmaredia.com

# OR

NEXT_PUBLIC_ANALYTICS_PROVIDER=google
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

**Important:** 
- Never commit `.env.local` to Git (it's in `.gitignore`)
- Use `NEXT_PUBLIC_` prefix for client-side variables

---

## 🚀 Deployment

### Vercel/Netlify:
- Add environment variables in dashboard
- They'll be available automatically

### GitHub Pages:
- For single-file HTML: Just uncomment the script
- For Next.js: Use Vercel/Netlify instead (easier env var management)

---

## 💡 Recommendations

**For Personal Portfolio:**
- Use **Plausible** (privacy-friendly, simple)

**For Business/Client Work:**
- Use **Google Analytics** (more features, integrations)

**For Maximum Privacy:**
- Use **Plausible** or no analytics at all

---

## ❓ Troubleshooting

**Analytics not working?**
1. Check browser console for errors
2. Verify domain/ID is correct
3. Check Do Not Track is disabled
4. Clear browser cache
5. Check ad blockers (they may block analytics)

**Next.js analytics not loading?**
1. Verify `.env.local` exists
2. Restart dev server after adding env vars
3. Check variable names start with `NEXT_PUBLIC_`
4. Verify provider is "plausible" or "google"

---

## 📚 Additional Resources

- [Plausible Docs](https://plausible.io/docs)
- [Google Analytics 4 Setup](https://support.google.com/analytics/answer/9304153)
- [GDPR Compliance Guide](https://gdpr.eu/what-is-gdpr/)

