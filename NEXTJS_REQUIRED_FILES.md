# Next.js Required Files for Deployment

This guide lists all files needed for the Next.js website to run completely functional.

## ✅ Required Files Structure

```
site-next/
├── app/                          ✅ REQUIRED
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          ✅ API route for contact form
│   ├── globals.css               ✅ Global styles
│   ├── layout.tsx                ✅ Root layout
│   └── page.tsx                  ✅ Home page
│
├── components/                    ✅ REQUIRED
│   ├── Analytics.tsx             ✅ Analytics component
│   ├── Awards.tsx                ✅ Awards/Activities component
│   ├── Chip.tsx                  ✅ Chip component
│   ├── Contact.tsx               ✅ Contact form component
│   ├── Coursework.tsx            ✅ Coursework component
│   ├── CurrentlyLearning.tsx     ✅ Currently Learning component
│   ├── Education.tsx             ✅ Education component
│   ├── Experience.tsx            ✅ Experience component
│   ├── Footer.tsx                ✅ Footer component
│   ├── Header.tsx                ✅ Header component
│   ├── Hero.tsx                  ✅ Hero section component
│   ├── Highlights.tsx            ✅ Highlights component
│   ├── ProjectCard.tsx           ✅ Project card component
│   ├── Projects.tsx              ✅ Projects component
│   ├── Skills.tsx                ✅ Skills component
│   └── ThemeToggle.tsx           ✅ Theme toggle component
│
├── public/                       ✅ REQUIRED
│   ├── Rakin_Maredia_Resume.pdf ✅ Resume PDF
│   ├── profile-photo.jpg         ✅ Profile photo
│   ├── tamu-logo.png             ✅ TAMU logo
│   ├── manifest.json             ✅ PWA manifest
│   └── assets/                   ⚪ Optional (for og-image.png)
│
├── .eslintrc.json                ✅ REQUIRED (ESLint config)
├── .gitignore                    ✅ REQUIRED (Git ignore rules)
├── .prettierrc                   ✅ REQUIRED (Prettier config)
├── next.config.js                ✅ REQUIRED (Next.js config)
├── next-env.d.ts                 ✅ REQUIRED (TypeScript definitions)
├── package.json                  ✅ REQUIRED (Dependencies)
├── postcss.config.mjs             ✅ REQUIRED (PostCSS config)
├── tailwind.config.ts            ✅ REQUIRED (Tailwind config)
└── tsconfig.json                 ✅ REQUIRED (TypeScript config)
```

---

## 📦 Files Breakdown

### 1. **Configuration Files** (All Required)

- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.ts` - Tailwind CSS configuration
- `next.config.js` - Next.js configuration
- `postcss.config.mjs` - PostCSS configuration
- `.eslintrc.json` - ESLint rules
- `.prettierrc` - Prettier formatting rules
- `.gitignore` - Git ignore patterns
- `next-env.d.ts` - Next.js TypeScript definitions

### 2. **Source Code** (All Required)

**App Directory:**
- `app/layout.tsx` - Root layout with metadata
- `app/page.tsx` - Home page component
- `app/globals.css` - Global CSS styles
- `app/api/contact/route.ts` - Contact form API endpoint

**Components Directory:**
- All 16 component files (`.tsx` files)

### 3. **Public Assets** (All Required)

- `public/Rakin_Maredia_Resume.pdf` - Resume PDF
- `public/profile-photo.jpg` - Profile photo
- `public/tamu-logo.png` - TAMU logo
- `public/manifest.json` - PWA manifest

**Optional:**
- `public/assets/og-image.png` - Open Graph image (for social sharing)

---

## ❌ Files NOT Needed (Excluded by .gitignore)

These are generated/installed automatically:

- `node_modules/` - Installed via `npm install`
- `.next/` - Generated during build
- `out/` - Generated during export
- `.env.local` - Environment variables (create locally)
- `.DS_Store` - OS files
- `*.log` - Log files

---

## 🚀 Deployment Checklist

### Before Deploying:

- [ ] All configuration files present
- [ ] All component files present
- [ ] All public assets present (resume, photos, logos)
- [ ] `package.json` has all dependencies
- [ ] `.gitignore` is configured
- [ ] Environment variables set (if using analytics)

### After Uploading:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the site:**
   ```bash
   npm run build
   ```

3. **Test locally:**
   ```bash
   npm run dev
   ```

---

## 📋 Quick File List

**Total Required Files: ~35 files**

**Must Have:**
- 9 configuration files
- 4 app files
- 16 component files
- 4+ public assets
- 1 package.json

---

## 🔍 Verify All Files Are Present

Run this command in the `site-next` directory:

```bash
# Check required files exist
ls -la app/layout.tsx app/page.tsx app/globals.css
ls -la components/*.tsx
ls -la public/*.pdf public/*.jpg public/*.png
ls -la package.json tsconfig.json tailwind.config.ts next.config.js
```

---

## 💡 Important Notes

1. **node_modules is NOT uploaded** - It's installed via `npm install` after upload
2. **.env.local is NOT uploaded** - Create it locally with your analytics keys
3. **Build files (.next/, out/) are NOT uploaded** - Generated during deployment
4. **All source files ARE uploaded** - Everything in `app/`, `components/`, and `public/`

---

## ✅ Current Status

All required files are already in your Git repository and ready to push!

