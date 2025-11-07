# Formspree Setup Guide

The contact form is configured to use Formspree, a free form handling service. Follow these steps to make it functional:

## Step 1: Create a Formspree Account

1. Go to [https://formspree.io](https://formspree.io)
2. Click "Sign Up" (free account is sufficient)
3. Verify your email address

## Step 2: Create a New Form

1. After logging in, click "New Form"
2. Give it a name (e.g., "Website Contact Form")
3. Add your email address where you want to receive submissions
4. Click "Create Form"

## Step 3: Get Your Form ID

1. After creating the form, you'll see a form endpoint URL like:
   ```
   https://formspree.io/f/abc123xyz
   ```
2. Copy the form ID (the part after `/f/`), e.g., `abc123xyz`

## Step 4: Update Your Website

### For Single-File Version (`index.html`):

1. Open `index.html` in a text editor
2. Find this line (around line 650):
   ```javascript
   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORMSPREE_ID';
   ```
3. Replace `YOUR_FORMSPREE_ID` with your actual form ID:
   ```javascript
   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/abc123xyz';
   ```

### For Next.js Version (`site-next/`):

1. Open `site-next/components/Contact.tsx`
2. Find this line (around line 15):
   ```typescript
   const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORMSPREE_ID";
   ```
3. Replace `YOUR_FORMSPREE_ID` with your actual form ID:
   ```typescript
   const FORMSPREE_ENDPOINT = "https://formspree.io/f/abc123xyz";
   ```

## Step 5: Test the Form

1. Save your changes
2. Open your website
3. Fill out and submit the contact form
4. Check your email for the submission notification
5. You should see a success message on the website

## Free Tier Limits

- **50 submissions per month** (free tier)
- Unlimited forms
- Email notifications
- Spam protection included

## Alternative: Use Your Own Email

If you prefer not to use Formspree, you can:

1. **Use mailto: links** (simpler but less reliable)
2. **Set up a serverless function** (Vercel, Netlify Functions)
3. **Use another service** like:
   - [EmailJS](https://www.emailjs.com/)
   - [Getform](https://getform.io/)
   - [Web3Forms](https://web3forms.com/)

## Troubleshooting

- **Form not submitting?** Check that you've replaced `YOUR_FORMSPREE_ID` with your actual ID
- **Not receiving emails?** Check your spam folder and Formspree dashboard
- **Getting errors?** Make sure your form ID is correct and the form is active in Formspree

## Security Features Included

The form already includes:
- ✅ Honeypot field (catches bots)
- ✅ Timestamp validation (prevents too-fast submissions)
- ✅ Client-side validation
- ✅ Formspree's built-in spam protection

