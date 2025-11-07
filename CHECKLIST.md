# Website Quality Checklist

Use this checklist to verify all requirements before deployment.

## ✅ Accessibility (WCAG 2.2 AA)

### Keyboard Navigation
- [ ] Skip-to-content link works and is visible on focus
- [ ] All interactive elements are keyboard accessible
- [ ] Tab order is logical and follows visual flow
- [ ] Focus indicators are visible (2px outline, sufficient contrast)
- [ ] No keyboard traps

### Semantic HTML
- [ ] Proper heading hierarchy (h1 → h2 → h3, no skipping)
- [ ] Landmarks used: `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`
- [ ] Lists use `<ul>` or `<ol>` with `<li>`
- [ ] Forms have proper `<label>` associations
- [ ] Buttons vs links: buttons for actions, links for navigation

### ARIA & Labels
- [ ] Icon-only buttons have `aria-label`
- [ ] Decorative images have `alt=""`
- [ ] Informative images have descriptive `alt` text
- [ ] Form errors have `aria-describedby` or `aria-invalid`
- [ ] No redundant ARIA (e.g., `<button>` doesn't need `role="button"`)

### Color Contrast
- [ ] Text contrast ≥ 4.5:1 (normal text)
- [ ] Text contrast ≥ 3:1 (large text, 18pt+ or 14pt+ bold)
- [ ] Interactive elements have sufficient contrast
- [ ] Focus indicators have sufficient contrast
- [ ] Tested with color contrast checker (WebAIM, axe DevTools)

### Screen Reader Testing
- [ ] Tested with VoiceOver (macOS) or NVDA (Windows)
- [ ] All content is announced correctly
- [ ] Form labels are read correctly
- [ ] Navigation landmarks are identified

## ⚡ Performance

### Lighthouse Scores
- [ ] Performance: ≥95
- [ ] Accessibility: ≥95
- [ ] Best Practices: ≥95
- [ ] SEO: ≥95

### Metrics
- [ ] Time to Interactive (TTI): <1.5s on 4G
- [ ] First Contentful Paint (FCP): <1.0s
- [ ] Largest Contentful Paint (LCP): <2.5s
- [ ] Cumulative Layout Shift (CLS): <0.1
- [ ] Total page size: ≤200KB (excluding PDF)

### Optimization
- [ ] No render-blocking resources
- [ ] CSS is inlined (single-file) or critical CSS extracted
- [ ] Images optimized (<60KB each, WebP/AVIF where possible)
- [ ] No unnecessary JavaScript
- [ ] Fonts use system stack (no external font loading)
- [ ] Preload critical resources (`og-image.png`, favicons)

### Network
- [ ] Tested on simulated 4G (Chrome DevTools)
- [ ] Tested on slow 3G
- [ ] No large third-party scripts blocking render

## 🔍 SEO

### Meta Tags
- [ ] `<title>`: 50-60 characters, includes name and role
- [ ] Meta description: 145-160 characters, compelling
- [ ] Canonical URL set correctly
- [ ] OpenGraph tags complete (title, description, image, URL, type)
- [ ] Twitter Card tags complete
- [ ] Robots meta: `index, follow` (or appropriate)

### Structured Data
- [ ] Schema.org Person JSON-LD present
- [ ] Validates on [schema.org validator](https://validator.schema.org/)
- [ ] Includes: name, jobTitle, affiliation, email, sameAs (LinkedIn, GitHub)

### Technical SEO
- [ ] `robots.txt` exists and allows indexing
- [ ] `sitemap.xml` exists and references correct domain
- [ ] All internal links work (no 404s)
- [ ] External links use `rel="noopener noreferrer"`
- [ ] URLs are clean and descriptive
- [ ] Mobile-friendly (responsive design)

### Content
- [ ] H1 tag on homepage (one per page)
- [ ] Descriptive alt text on images
- [ ] Semantic HTML structure
- [ ] Content is unique and relevant

## 🔒 Security

### Headers (See SECURITY_HEADERS.md)
- [ ] Content-Security-Policy configured
- [ ] X-Content-Type-Options: nosniff
- [ ] X-Frame-Options: DENY or SAMEORIGIN
- [ ] Referrer-Policy set
- [ ] Strict-Transport-Security (HSTS) if using HTTPS

### Forms
- [ ] Honeypot field present and hidden
- [ ] Timestamp check implemented (submission time validation)
- [ ] Rate limiting on API endpoint (Next.js)
- [ ] Form validation on client and server
- [ ] No sensitive data in client-side code

### Third-Party
- [ ] Only trusted third-party scripts (analytics)
- [ ] External links use `rel="noopener noreferrer"`
- [ ] No inline event handlers (use addEventListener)
- [ ] No `eval()` or `innerHTML` with user input

## 📱 Mobile & Responsive

### Viewport
- [ ] `<meta name="viewport">` present
- [ ] Tested on iPhone (Safari)
- [ ] Tested on Android (Chrome)
- [ ] Tested on tablet sizes

### Layout
- [ ] No horizontal scrolling
- [ ] Touch targets ≥44x44px
- [ ] Text is readable without zooming
- [ ] Navigation works on mobile
- [ ] Forms are usable on mobile

## 🧪 Validation

### HTML
- [ ] Validates on [W3C Validator](https://validator.w3.org/) with 0 errors
- [ ] No deprecated HTML elements
- [ ] Proper DOCTYPE

### CSS
- [ ] CSS validates (if external)
- [ ] No browser-specific hacks (use standard CSS)

### JavaScript
- [ ] No console errors
- [ ] No TypeScript errors (Next.js)
- [ ] ESLint passes (Next.js)

## 📄 Content

### Accuracy
- [ ] All dates are correct
- [ ] All links work
- [ ] Contact information is correct
- [ ] Social media links are correct
- [ ] Résumé PDF link works

### Copy
- [ ] Factual, no fluff
- [ ] Numbers/metrics included where possible
- [ ] Result-first bullets
- [ ] No first-person in bullets
- [ ] Active voice

## 🎯 Functionality

### Links
- [ ] All internal anchors work (#projects, #experience, etc.)
- [ ] External links open in new tab with proper attributes
- [ ] Résumé PDF downloads correctly

### Forms
- [ ] Contact form submits successfully
- [ ] Form validation works
- [ ] Success/error messages display
- [ ] Honeypot prevents bot submissions

### Interactive Elements
- [ ] Buttons have hover states
- [ ] Links have focus states
- [ ] Smooth scrolling works
- [ ] Print styles work (if implemented)

## 📊 Analytics & Tracking

- [ ] Analytics script added (if using)
- [ ] Opt-out functionality works
- [ ] Download tracking on résumé button (if implemented)
- [ ] Privacy policy or notice (if required)

## 🚀 Deployment

### Pre-Deployment
- [ ] All placeholder content replaced
- [ ] Formspree ID updated
- [ ] Domain URLs updated in all files
- [ ] Résumé PDF added
- [ ] OG image created and added

### Post-Deployment
- [ ] HTTPS enabled
- [ ] Custom domain configured
- [ ] DNS records correct
- [ ] SSL certificate valid
- [ ] Site loads correctly
- [ ] All links work
- [ ] Forms submit successfully

## 📝 Documentation

- [ ] README.md complete
- [ ] CHECKLIST.md complete
- [ ] SECURITY_HEADERS.md complete
- [ ] Code comments where needed

---

## Quick Test Commands

```bash
# HTML Validation
curl -s "https://validator.w3.org/nu/?out=json" -d "file=@index.html"

# Lighthouse (Chrome DevTools)
# Open DevTools → Lighthouse → Run audit

# Schema.org Validation
# Visit: https://validator.schema.org/
# Paste JSON-LD from page source

# Mobile Testing
# Chrome DevTools → Device Toolbar → Test various devices
```

