# Deploy to Vercel - Step by Step Guide

## Method 1: Deploy via Vercel Website (Easiest)

### Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon → "New repository"
3. Name it: `upgrade-portfolio`
4. Make it Public or Private
5. Click "Create repository"

### Step 2: Push Your Code to GitHub

Open terminal in your project folder and run:

```bash
git init
git add .
git commit -m "Initial commit - Upgrade portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/upgrade-portfolio.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### Step 3: Deploy to Vercel

1. Go to [Vercel.com](https://vercel.com)
2. Click "Sign Up" and sign in with GitHub
3. Click "Add New..." → "Project"
4. Import your `upgrade-portfolio` repository
5. Vercel will auto-detect settings:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click "Deploy"

### Step 4: Done!

Your site will be live at: `https://upgrade-portfolio.vercel.app`

You can customize the domain in Vercel settings.

---

## Method 2: Deploy via Vercel CLI (For Developers)

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

### Step 3: Deploy

```bash
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- Project name? `upgrade-portfolio`
- Directory? `./`
- Override settings? **N**

### Step 4: Deploy to Production

```bash
vercel --prod
```

---

## After Deployment

### Custom Domain (Optional)

1. Go to your project in Vercel dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Update DNS records as instructed

### Environment Variables

If you add any environment variables (like for contact form services):
1. Go to "Settings" → "Environment Variables"
2. Add your variables
3. Redeploy the project

---

## Automatic Deployments

Once connected to GitHub:
- Every push to `main` branch = automatic deployment
- Pull requests get preview deployments
- No manual deployment needed

---

## Your Live URLs

After deployment, you'll get:
- Production: `https://upgrade-portfolio.vercel.app`
- Preview: `https://upgrade-portfolio-git-branch.vercel.app`

---

## Troubleshooting

**Build fails?**
- Make sure `npm run build` works locally first
- Check Vercel build logs for errors

**404 errors on routes?**
- The `vercel.json` file handles this (already included)

**Need help?**
- Vercel Docs: [https://vercel.com/docs](https://vercel.com/docs)
- Vercel Support: Available in dashboard

---

## Quick Deploy Checklist

- [ ] Code is working locally (`npm run dev`)
- [ ] Build works (`npm run build`)
- [ ] Push code to GitHub
- [ ] Import to Vercel
- [ ] Deploy
- [ ] Test live site
- [ ] Share your URL!

Your portfolio will be live in under 5 minutes! 🚀
