# 🚀 GitHub Pages Deployment Guide for tipjar.social

## 📋 **Prerequisites**
- ✅ GitHub repository created
- ✅ Domain `tipjar.social` secured
- ✅ Next.js app configured for static export

## 🔧 **Step 1: Push Code to GitHub**

```bash
# In the onchaintipjar directory
git init
git add .
git commit -m "Initial commit: OnchainTipJar for Onchain Summer Awards"
git branch -M main
git remote add origin https://github.com/[YOUR_USERNAME]/onchaintipjar.git
git push -u origin main
```

## 🔧 **Step 2: Configure GitHub Pages**

1. Go to your repository: `https://github.com/[YOUR_USERNAME]/onchaintipjar`
2. Click **Settings** tab
3. Scroll to **Pages** section
4. Under **Source**, select: **GitHub Actions**
5. The workflow will automatically deploy on push to main

## 🔧 **Step 3: Configure Custom Domain**

### **In GitHub:**
1. In **Pages** settings, add custom domain: `tipjar.social`
2. Check **"Enforce HTTPS"** (after DNS propagates)

### **In Your Domain Registrar:**
Configure these DNS records for `tipjar.social`:

```
Type: CNAME
Name: @
Value: [YOUR_USERNAME].github.io

Type: CNAME  
Name: www
Value: [YOUR_USERNAME].github.io
```

**Alternative A Records (if CNAME @ not supported):**
```
Type: A
Name: @
Value: 185.199.108.153

Type: A
Name: @
Value: 185.199.109.153

Type: A
Name: @
Value: 185.199.110.153

Type: A
Name: @
Value: 185.199.111.153
```

## 🔧 **Step 4: Deploy**

```bash
# From onchaintipjar directory
npm run deploy
```

**Or just push to trigger automatic deployment:**
```bash
git add .
git commit -m "Deploy to tipjar.social"
git push
```

## 🔧 **Step 5: Verify Deployment**

1. **Check GitHub Actions**: Go to **Actions** tab, verify deployment succeeded
2. **Test domain**: Visit `https://tipjar.social` (may take 5-10 minutes)
3. **Test functionality**: Verify wallet connection and tipping works

## 🎯 **Competition Ready!**

Once deployed:
- ✅ **Demo URL**: `https://tipjar.social`
- ✅ **GitHub repo**: Public and accessible
- ✅ **Domain configured**: Professional branding
- ✅ **HTTPS enabled**: Secure for wallet connections

## 🔧 **Troubleshooting**

### **Common Issues:**

1. **404 Error**: Check GitHub Pages source is set to "GitHub Actions"
2. **Domain not working**: DNS can take up to 24 hours to propagate
3. **Build fails**: Check GitHub Actions logs for errors
4. **Assets not loading**: Verify `next.config.mjs` has correct settings

### **Quick Fixes:**

```bash
# If build fails, try locally first:
npm run export
# Check if docs/ folder is created

# Force deploy:
git commit --allow-empty -m "Trigger deployment"
git push
```

## 📞 **Support**

If deployment issues persist:
1. Check GitHub Actions logs
2. Verify DNS settings with your registrar
3. Ensure all files are committed and pushed
4. Test local export: `npm run export`

---

# 🎉 **Your app will be live at https://tipjar.social!**
