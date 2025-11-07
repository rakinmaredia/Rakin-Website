# Quick Push Instructions

Your files are ready! Here's the fastest way to push:

## 🚀 Method 1: Personal Access Token (2 minutes)

1. **Create Token:**
   - Visit: https://github.com/settings/tokens/new
   - Name: `Website Push`
   - Expiration: `90 days` (or `No expiration`)
   - Scopes: Check ✅ `repo`
   - Click **"Generate token"**
   - **COPY THE TOKEN** (starts with `ghp_...`)

2. **Push:**
   ```bash
   cd "/Users/rakinmaredia/Desktop/Rakin Website"
   git push -u origin main
   ```
   - Username: `rakinmaredia`
   - Password: **Paste the token** (not your GitHub password)

## 🔐 Method 2: Add SSH Key to GitHub (One-time setup)

1. **Copy your SSH key:**
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```
   (Copy the entire output)

2. **Add to GitHub:**
   - Visit: https://github.com/settings/keys
   - Click **"New SSH key"**
   - Title: `MacBook` (or any name)
   - Key: Paste the SSH key
   - Click **"Add SSH key"**

3. **Switch to SSH and push:**
   ```bash
   cd "/Users/rakinmaredia/Desktop/Rakin Website"
   git remote set-url origin git@github.com:rakinmaredia/Rakin-Website.git
   git push -u origin main
   ```

## 💻 Method 3: GitHub Desktop (Easiest - No commands!)

1. Download: https://desktop.github.com/
2. Sign in with GitHub
3. File → Add Local Repository
4. Choose: `/Users/rakinmaredia/Desktop/Rakin Website`
5. Click **"Publish repository"**

---

## ✅ After Pushing

Your files will be live at:
**https://github.com/rakinmaredia/Rakin-Website**

Then you can:
- Deploy to Vercel (recommended for Next.js)
- Deploy to Netlify
- Set up GitHub Pages

---

**Recommendation:** Use Method 1 (Personal Access Token) - it's the fastest! 🚀

