# How to Update Your Published Website

This guide explains how to make changes to your website after it's been published.

## 🔄 General Update Process

The process depends on where your website is hosted. Here's the workflow:

1. **Make changes locally** (on your computer)
2. **Test changes** (make sure everything works)
3. **Push changes to Git** (if using version control)
4. **Deploy/republish** (platform automatically updates or you manually upload)

---

## 📦 Option 1: Single-File HTML Version

### If Hosted on GitHub Pages:

1. **Edit your files locally:**
   - Open `index.html` in your code editor
   - Make your changes
   - Save the file

2. **Push to GitHub:**
   ```bash
   git add index.html
   git commit -m "Update website content"
   git push origin main
   ```

3. **GitHub Pages automatically updates** (usually within 1-2 minutes)

### If Hosted on Netlify:

1. **Edit files locally**
2. **Drag and drop** the updated folder to Netlify dashboard
   - OR use Netlify CLI: `netlify deploy --prod`
   - OR connect to Git (auto-deploys on push)

### If Hosted on Vercel:

1. **Edit files locally**
2. **Connect to Git** (recommended):
   - Push changes to GitHub
   - Vercel auto-deploys
3. **Or use CLI:**
   ```bash
   vercel --prod
   ```

---

## ⚛️ Option 2: Next.js Version

### If Hosted on Vercel (Recommended):

1. **Edit files locally:**
   ```bash
   cd site-next
   # Edit any component files
   ```

2. **Test locally:**
   ```bash
   npm run dev
   # Visit http://localhost:3000 to preview
   ```

3. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Update website"
   git push origin main
   ```

4. **Vercel automatically deploys** (usually 1-3 minutes)

### If Hosted on Netlify:

1. **Edit files locally**
2. **Build the site:**
   ```bash
   cd site-next
   npm run build
   ```

3. **Deploy:**
   - **Option A:** Connect to Git (auto-deploys)
   - **Option B:** Drag `out/` folder to Netlify
   - **Option C:** Use CLI: `netlify deploy --prod --dir=out`

### If Hosted on GitHub Pages:

1. **Edit files locally**
2. **Build and export:**
   ```bash
   cd site-next
   npm run build
   # Make sure next.config.js has: output: 'export'
   ```

3. **Push the `out/` folder:**
   ```bash
   git add out/
   git commit -m "Update website"
   git push origin main
   ```

---

## 📝 Common Updates

### Update Your Resume:

1. **Replace the PDF:**
   - Replace `Rakin_Maredia_Resume.pdf` with new version
   - Keep the same filename

2. **Deploy:**
   - Follow steps above for your hosting platform

### Update Profile Photo:

1. **Replace the image:**
   - Replace `profile-photo.jpg` with new photo
   - Keep the same filename and format (JPG)

2. **Deploy:**
   - Follow steps above

### Update Content (Text, Projects, Experience):

1. **Edit the files:**
   - **Single-file:** Edit `index.html`
   - **Next.js:** Edit component files in `site-next/components/`

2. **Examples:**
   - Update projects: Edit `Projects.tsx` or projects section in `index.html`
   - Update experience: Edit `Experience.tsx` or experience section
   - Update skills: Edit `Skills.tsx` or skills section

3. **Deploy:**
   - Follow steps above

### Update Colors/Styling:

1. **Edit CSS:**
   - **Single-file:** Edit `<style>` section in `index.html`
   - **Next.js:** Edit `app/globals.css` or component styles

2. **Deploy:**
   - Follow steps above

### Update Contact Form:

1. **Change Formspree ID:**
   - Edit `Contact.tsx` or contact section in `index.html`
   - Update the Formspree endpoint

2. **Deploy:**
   - Follow steps above

---

## 🚀 Quick Update Workflow

### For GitHub Pages (Single-File):

```bash
# 1. Make your changes to index.html
# 2. Commit and push
git add .
git commit -m "Update website"
git push origin main

# GitHub Pages updates automatically in 1-2 minutes
```

### For Vercel (Next.js):

```bash
# 1. Make your changes
cd site-next
# Edit files...

# 2. Test locally
npm run dev

# 3. Push to GitHub
git add .
git commit -m "Update website"
git push origin main

# Vercel auto-deploys in 1-3 minutes
```

### For Netlify:

```bash
# 1. Make your changes
# 2. Build (if Next.js)
npm run build

# 3. Deploy
netlify deploy --prod

# Or just push to Git if connected
git push origin main
```

---

## ⚡ Fastest Update Methods

### 1. **GitHub + Auto-Deploy** (Fastest)
- Edit files locally
- Push to GitHub
- Platform auto-deploys
- **Time:** 1-3 minutes

### 2. **Direct Upload** (Simple)
- Edit files locally
- Drag and drop to hosting platform
- **Time:** Instant

### 3. **CLI Deploy** (Developer-friendly)
- Edit files locally
- Run deploy command
- **Time:** 1-2 minutes

---

## 🔍 How to Check Your Update Worked

1. **Wait 1-3 minutes** after deploying
2. **Hard refresh your browser:**
   - Mac: `Cmd + Shift + R`
   - Windows/Linux: `Ctrl + Shift + R`
3. **Check the deployment status:**
   - **Vercel:** Dashboard shows build status
   - **Netlify:** Dashboard shows deploy status
   - **GitHub Pages:** Settings → Pages shows last deployment

---

## 💡 Pro Tips

### 1. **Always Test Locally First**
```bash
# For Next.js
cd site-next
npm run dev

# For single-file HTML
# Just open index.html in browser
```

### 2. **Use Version Control (Git)**
- Makes updates easier
- Keeps history of changes
- Enables auto-deployment

### 3. **Keep a Backup**
- Save your files before major changes
- Use Git to revert if needed

### 4. **Update Regularly**
- Keep resume current
- Add new projects
- Update experience
- Refresh skills

---

## 🆘 Troubleshooting

### Changes Not Showing?

1. **Hard refresh:** `Cmd/Ctrl + Shift + R`
2. **Clear browser cache**
3. **Check deployment status** in hosting dashboard
4. **Wait a few minutes** (CDN cache)

### Build Errors?

1. **Check console** for error messages
2. **Test locally** first
3. **Check file paths** are correct
4. **Verify environment variables** (if using)

### Need to Rollback?

1. **GitHub:** Revert commit in history
2. **Vercel/Netlify:** Use deployment history to restore previous version

---

## 📚 Platform-Specific Guides

- **GitHub Pages:** https://docs.github.com/en/pages
- **Vercel:** https://vercel.com/docs
- **Netlify:** https://docs.netlify.com

---

## ✅ Update Checklist

Before deploying:
- [ ] Test changes locally
- [ ] Check all links work
- [ ] Verify images load
- [ ] Test contact form
- [ ] Check mobile responsiveness
- [ ] Review content for typos
- [ ] Commit changes to Git
- [ ] Deploy to hosting platform
- [ ] Verify live site updated

---

**Remember:** Most platforms auto-deploy when you push to Git, so updates are usually just:
1. Edit files
2. Push to Git
3. Wait 1-3 minutes
4. Done! ✨

