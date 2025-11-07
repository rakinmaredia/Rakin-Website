# What to Upload to GitHub

## Option 1: Single-File HTML Version (Simplest)

If you want to deploy just the `index.html` version to GitHub Pages, upload these files:

### Required Files:
```
Rakin Website/
├── index.html              ✅ REQUIRED - Main website file
├── Rakin_Maredia_Resume.pdf ✅ REQUIRED - Resume PDF
├── profile-photo.jpg       ✅ REQUIRED - Your profile photo
├── tamu-logo.png          ✅ REQUIRED - TAMU logo
├── robots.txt             ✅ REQUIRED - SEO file
├── sitemap.xml            ✅ REQUIRED - SEO file
├── manifest.json          ✅ REQUIRED - PWA manifest
└── README.md              ⚪ Optional - Documentation
```

### What NOT to upload:
- `site-next/` folder (Next.js version - separate deployment)
- `CHECKLIST.md`, `DEPLOYMENT_GUIDE.md`, etc. (documentation files - optional)
- Any `.DS_Store` files (Mac system files)

---

## Option 2: Next.js Version (Recommended)

If you want to deploy the Next.js version, upload the entire `site-next` folder:

### Required Files:
```
site-next/
├── app/                    ✅ REQUIRED - Next.js app directory
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── api/
├── components/             ✅ REQUIRED - React components
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Education.tsx
│   └── ... (all components)
├── public/                 ✅ REQUIRED - Static assets
│   ├── Rakin_Maredia_Resume.pdf
│   ├── profile-photo.jpg
│   └── tamu-logo.png
├── package.json            ✅ REQUIRED - Dependencies
├── tsconfig.json           ✅ REQUIRED - TypeScript config
├── tailwind.config.ts      ✅ REQUIRED - Tailwind config
├── next.config.js          ✅ REQUIRED - Next.js config (if exists)
├── .gitignore             ✅ REQUIRED - Git ignore rules
└── README.md              ⚪ Optional
```

### What NOT to upload (handled by .gitignore):
- `node_modules/` - Will be installed via `npm install`
- `.next/` - Build folder, regenerated on build
- `.env.local` - Environment variables (if any)
- Any build artifacts

---

## Quick Upload Steps

### For Single-File HTML:

1. **Create a new GitHub repository** (name it something like `portfolio` or `rakin-website`)

2. **Upload these files only:**
   ```bash
   cd "/Users/rakinmaredia/Desktop/Rakin Website"
   
   # Initialize git (if not already done)
   git init
   
   # Add only the files you need
   git add index.html
   git add Rakin_Maredia_Resume.pdf
   git add profile-photo.jpg
   git add tamu-logo.png
   git add robots.txt
   git add sitemap.xml
   git add manifest.json
   
   # Commit
   git commit -m "Initial website upload"
   
   # Connect to GitHub and push
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

### For Next.js Version:

1. **Create a new GitHub repository**

2. **Upload the entire site-next folder:**
   ```bash
   cd "/Users/rakinmaredia/Desktop/Rakin Website/site-next"
   
   # Initialize git
   git init
   
   # Add all files (gitignore will exclude node_modules, .next, etc.)
   git add .
   
   # Commit
   git commit -m "Initial Next.js website"
   
   # Connect and push
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

---

## File Checklist

### Single-File HTML - Must Have:
- [ ] `index.html` - Your website
- [ ] `Rakin_Maredia_Resume.pdf` - Resume file
- [ ] `profile-photo.jpg` - Your photo
- [ ] `tamu-logo.png` - TAMU logo
- [ ] `robots.txt` - For SEO
- [ ] `sitemap.xml` - For SEO
- [ ] `manifest.json` - PWA support

### Next.js Version - Must Have:
- [ ] All files in `site-next/` folder
- [ ] `package.json` - Dependencies list
- [ ] All component files
- [ ] All files in `public/` folder (resume, photos, logos)
- [ ] Configuration files (tsconfig.json, tailwind.config.ts, etc.)

---

## Important Notes

1. **Don't upload `node_modules`** - It's huge and will be installed automatically
2. **Don't upload `.next` folder** - It's a build artifact
3. **Check file sizes** - Make sure images aren't too large (optimize if needed)
4. **Update URLs** - Before deploying, update `https://rakinmaredia.com` to your actual domain

---

## Recommended: Upload Everything (Both Versions)

You can upload the entire project folder to GitHub, then choose which version to deploy:

```bash
cd "/Users/rakinmaredia/Desktop/Rakin Website"

# Create .gitignore to exclude unnecessary files
cat > .gitignore << EOF
# Dependencies
site-next/node_modules/
site-next/.next/
site-next/.env.local

# Mac files
.DS_Store

# Optional: Exclude documentation if you want
# CHECKLIST.md
# DEPLOYMENT_GUIDE.md
# FORMSPREE_SETUP.md
EOF

# Initialize and push
git init
git add .
git commit -m "Personal website - both HTML and Next.js versions"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

This way you have both versions in one repo and can deploy either one!

