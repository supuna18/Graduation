# RashmiOS Deployment Guide 🚀

## Prerequisites

Before deploying, make sure you have:
1. ✅ Customized `src/config/rashmiData.ts` with real content
2. ✅ Added photos to `public/photos/` (optional but recommended)
3. ✅ Added music to `public/music/` (optional)
4. ✅ Tested locally with `npm run dev`
5. ✅ Built successfully with `npm run build`

## Option 1: Vercel (Recommended - Easiest) ⭐

### Method A: Vercel CLI (2 minutes)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Build the project
npm run build

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? (your account)
# - Link to existing project? N
# - Project name? rashmi-os (or your choice)
# - Directory? ./
# - Override settings? N

# Deploy to production
vercel --prod
```

**Result**: You'll get a URL like `https://rashmi-os.vercel.app`

### Method B: Vercel GitHub Integration (Automatic)

1. Push code to GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel auto-detects Vite settings
6. Click "Deploy"

**Automatic deployments**: Every push to main branch redeploys

---

## Option 2: Netlify (Drag & Drop) 🎯

### Method A: Netlify Drop (Easiest - No CLI)

```bash
# Build the project
npm run build
```

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag and drop the `dist` folder
3. Done! Get instant URL

### Method B: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy

# When satisfied, deploy to production
netlify deploy --prod
```

---

## Option 3: GitHub Pages (Free Hosting)

### Step 1: Update vite.config.ts

Add base path (replace 'your-repo-name'):

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/', // Add this line
})
```

### Step 2: Deploy Script

Add to `package.json` scripts:

```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

### Step 3: Install and Deploy

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Build and deploy
npm run deploy
```

### Step 4: Configure GitHub

1. Go to repository Settings → Pages
2. Source: gh-pages branch
3. Save

**URL**: `https://your-username.github.io/your-repo-name/`

---

## Option 4: Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting
# Select: Use existing project or create new
# Public directory: dist
# Single-page app: Yes
# GitHub deploys: No (optional)

# Build
npm run build

# Deploy
firebase deploy
```

---

## Option 5: Surge.sh (Ultra Fast)

```bash
# Install Surge
npm install -g surge

# Build
npm run build

# Deploy
cd dist
surge

# Choose subdomain or use generated one
```

---

## Option 6: Render

1. Push code to GitHub
2. Go to [render.com](https://render.com)
3. New → Static Site
4. Connect GitHub repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Create Static Site

---

## Post-Deployment Checklist ✅

After deploying, test these:

- [ ] Lock screen loads properly
- [ ] Clock updates in real-time
- [ ] Fingerprint unlock works (with confetti)
- [ ] All 6 apps open correctly
- [ ] Photo gallery works (with or without images)
- [ ] Music player shows (even if no audio)
- [ ] Letter typewriter animation works
- [ ] Gift voucher can be claimed
- [ ] Exam stress bin empties with confetti
- [ ] Responsive on mobile (test with phone)
- [ ] Responsive on desktop
- [ ] All animations are smooth

---

## Custom Domain Setup

### For Vercel:
1. Project Settings → Domains
2. Add your domain
3. Update DNS records as shown

### For Netlify:
1. Site Settings → Domain Management
2. Add custom domain
3. Configure DNS

### For GitHub Pages:
1. Add `CNAME` file in `public/` with your domain
2. Update DNS to point to GitHub Pages

---

## Environment-Specific Tips

### For Production:
- Remove any console.logs if added
- Test on multiple devices
- Share URL before the reveal!
- Consider adding password protection for surprise

### Adding Password Protection (Optional):

Create `public/_redirects` for Netlify:
```
/*  /password-protection  200!
```

Or use Vercel password protection in project settings.

---

## Recommended: Vercel Free Tier Advantages

✅ Automatic HTTPS  
✅ Global CDN  
✅ Zero configuration  
✅ GitHub integration  
✅ Preview deployments  
✅ Custom domain support  
✅ 100GB bandwidth/month  
✅ Unlimited projects  

---

## Quick Deploy Commands Summary

```bash
# Vercel (Fastest)
npm install -g vercel
npm run build
vercel --prod

# Netlify CLI
npm install -g netlify-cli
npm run build
netlify deploy --prod

# GitHub Pages
npm install --save-dev gh-pages
npm run deploy

# Firebase
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy

# Surge
npm install -g surge
npm run build
cd dist && surge
```

---

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- GitHub Pages: https://pages.github.com
- Firebase: https://firebase.google.com/docs/hosting

---

**Ready to share RashmiOS with the world! 🎓✨**

Choose your deployment platform and follow the steps above. Vercel is recommended for the smoothest experience!
