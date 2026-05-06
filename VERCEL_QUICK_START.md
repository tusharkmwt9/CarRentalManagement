# 🚀 Vercel Deployment - Quick Start Guide

## Car Rental Management System
**GitHub Repo:** https://github.com/tusharkmwt9/CarRentalManagement.git

---

## ⚡ 5-Minute Quick Deploy

### Step 1: Push to GitHub
```bash
git add .
git commit -m "Add Vercel configuration"
git push origin main
```

### Step 2: Connect to Vercel
1. Go to https://vercel.com/new
2. Import GitHub repository: `tusharkmwt9/CarRentalManagement`
3. Configure as follows:
   - **Framework Preset:** Other
   - **Root Directory:** ./
   - **Build Command:** `npm run vercel-build`
   - **Output Directory:** `frontend/build`
   - **Install Command:** `npm install`

### Step 3: Add Environment Variables
In Vercel Dashboard → Settings → Environment Variables:

```
REACT_APP_API_URL = https://[your-project].vercel.app/api
DB_HOST = your-database-host
DB_PORT = 3306
DB_USER = your-db-username
DB_PASSWORD = your-db-password
DB_NAME = car_rental_db
JWT_SECRET = your-secret-key-here
NODE_ENV = production
```

### Step 4: Deploy
Click "Deploy" - Vercel will automatically build and deploy your project!

---

## 📝 Configuration Files Included

| File | Purpose |
|------|---------|
| `vercel.json` | Main Vercel configuration |
| `.vercelignore` | Files to exclude from deployment |
| `api/index.js` | Serverless API handler |
| `api/middleware.js` | CORS & Rate limiting |
| `vercel-build.js` | Custom build script |
| `.env.vercel` | Environment variables template |
| `VERCEL_DEPLOYMENT_GUIDE.md` | Detailed deployment guide |

---

## ✅ Post-Deployment Checklist

- [ ] Domain name configured
- [ ] Environment variables verified
- [ ] Database connection tested
- [ ] API routes responding (check /api/health)
- [ ] Frontend pages loading correctly
- [ ] Login/Registration working
- [ ] Reservations & Payments functioning
- [ ] CORS errors resolved

---

## 🔗 Key Endpoints After Deployment

```
Production URL: https://[your-project].vercel.app

API Base: https://[your-project].vercel.app/api/

Health Check: https://[your-project].vercel.app/api/health

Frontend Routes:
- /login - Login page
- /cars - Available cars
- /reservations - Booking page
- /customers - Customer list
- /payments - Payment history
- /invoices - Invoice generation
```

---

## 🆘 Common Issues & Solutions

### ❌ "CORS error" or "API not responding"
**Fix:** Update `REACT_APP_API_URL` in Vercel Environment Variables

### ❌ "Database connection failed"
**Fix:** 
- Verify DB credentials in Environment Variables
- Ensure database allows connections from Vercel IPs
- Check database is online and accessible

### ❌ "404 on frontend routes"
**Fix:** ✓ Already configured in `vercel.json` rewrites

### ❌ "Deployment fails"
**Fix:** 
- Check Vercel build logs
- Ensure all files are committed to GitHub
- Verify package.json in root, frontend, and backend

---

## 📊 Useful Commands

```bash
# Deploy to preview (no --prod)
vercel deploy

# Deploy to production
vercel deploy --prod

# View logs
vercel logs [deployment-id]

# List deployments
vercel list

# Link project to Vercel
vercel link

# Check project status
vercel status
```

---

## 🔐 Security Best Practices

1. ✅ Never commit `.env` files to GitHub
2. ✅ Use Vercel Dashboard for environment variables
3. ✅ Enable HTTPS (automatic with Vercel)
4. ✅ Keep JWT_SECRET secure
5. ✅ Whitelist database IP (if using external DB)

---

## 📈 Monitoring & Analytics

After deployment:
1. Go to Vercel Dashboard
2. Select your project
3. View real-time analytics:
   - Web Vitals
   - Performance metrics
   - Error tracking
   - Deployment history

---

## 💡 Tips & Tricks

- Use Vercel Preview Deployments for testing
- Configure custom domain in Settings → Domains
- Set up GitHub integrations for auto-deploy on push
- Use Vercel CLI for local testing
- Monitor logs in real-time with `vercel logs --follow`

---

## 📞 Support

- **Vercel Docs:** https://vercel.com/docs
- **GitHub Repo:** https://github.com/tusharkmwt9/CarRentalManagement
- **Deployment Help:** https://vercel.com/support

---

**Team:** Tushar Kumawat, Gourav Sharma, Vishal Carpenter  
**Last Updated:** 07-05-2026  
**Version:** 1.0.0
