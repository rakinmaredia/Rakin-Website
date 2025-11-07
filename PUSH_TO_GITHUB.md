# How to Push to GitHub

Your repository is connected! Now you need to authenticate and push. Here are your options:

## 🚀 Option 1: GitHub CLI (Easiest)

If you have GitHub CLI installed:

```bash
cd "/Users/rakinmaredia/Desktop/Rakin Website"
gh auth login
git push -u origin main
```

## 🔑 Option 2: Personal Access Token (Recommended)

1. **Create a Personal Access Token:**
   - Go to: https://github.com/settings/tokens
   - Click "Generate new token" → "Generate new token (classic)"
   - Name it: "Website Push"
   - Select scope: `repo` (full control of private repositories)
   - Click "Generate token"
   - **Copy the token** (you won't see it again!)

2. **Push using the token:**
   ```bash
   cd "/Users/rakinmaredia/Desktop/Rakin Website"
   git push -u origin main
   ```
   - When prompted for username: Enter your GitHub username
   - When prompted for password: **Paste the token** (not your password)

## 🔐 Option 3: SSH (Most Secure)

1. **Switch to SSH:**
   ```bash
   cd "/Users/rakinmaredia/Desktop/Rakin Website"
   git remote set-url origin git@github.com:rakinmaredia/Rakin-Website.git
   ```

2. **Make sure you have SSH keys set up:**
   - Check: `ls -la ~/.ssh/id_rsa.pub`
   - If not, generate: `ssh-keygen -t ed25519 -C "your_email@example.com"`
   - Add to GitHub: https://github.com/settings/keys

3. **Push:**
   ```bash
   git push -u origin main
   ```

## 💻 Option 4: GitHub Desktop (Visual)

1. Download GitHub Desktop: https://desktop.github.com/
2. Sign in with your GitHub account
3. Add the repository
4. Click "Publish repository"

## ✅ After Pushing

Once pushed, your files will be at:
**https://github.com/rakinmaredia/Rakin-Website**

You can then:
- Deploy to Vercel/Netlify (auto-detects Next.js)
- Set up GitHub Pages
- Share your code

---

## 🎯 Quick Command (After Authentication)

```bash
cd "/Users/rakinmaredia/Desktop/Rakin Website"
git push -u origin main
```

---

## 📝 What Will Be Pushed

- ✅ All website files (index.html, Next.js components)
- ✅ All assets (resume, photos, logos)
- ✅ All documentation
- ✅ Configuration files
- ❌ node_modules (excluded by .gitignore)
- ❌ .env.local (excluded by .gitignore)

---

**Your repository is ready! Just authenticate and push.** 🚀

