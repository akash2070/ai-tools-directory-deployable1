# Deployment Guide

This guide covers deployment to GitHub, Vercel, Railway, and Netlify.

## Quick Deployment Steps

### 1. GitHub Setup

1. Create a new repository on GitHub
2. Clone this repository to your local machine
3. Push the code to GitHub:

```bash
git init
git add .
git commit -m "Initial commit: AI Tools Directory"
git branch -M main
git remote add origin https://github.com/yourusername/ai-tools-directory.git
git push -u origin main
```

### 2. Vercel Deployment (Recommended)

1. Visit [vercel.com](https://vercel.com) and sign in with GitHub
2. Click "New Project" and import your GitHub repository
3. Configure environment variables:
   - `VITE_GA_MEASUREMENT_ID` (optional): Your Google Analytics ID
   - `NODE_ENV`: `production`
4. Deploy automatically

### 3. Railway Deployment

1. Visit [railway.app](https://railway.app) and sign in with GitHub
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Add environment variables in the Variables tab:
   - `VITE_GA_MEASUREMENT_ID` (optional)
   - `NODE_ENV`: `production`
   - `PORT`: `5000`
5. Deploy automatically

### 4. Netlify Deployment

1. Visit [netlify.com](https://netlify.com) and sign in with GitHub
2. Click "New site from Git" and select your repository
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Add environment variables:
   - `VITE_GA_MEASUREMENT_ID` (optional)
5. Deploy

## Environment Variables

### Required
- `NODE_ENV`: Set to `production` for deployment

### Optional
- `VITE_GA_MEASUREMENT_ID`: Google Analytics measurement ID for tracking

## Build Commands

- **Development**: `npm run dev`
- **Production Build**: `npm run build`
- **Preview**: `npm run preview`

## Domain Configuration

After deployment, you can configure custom domains:

- **Vercel**: Project Settings → Domains
- **Railway**: Project Settings → Environment → Domains
- **Netlify**: Site Settings → Domain Management

## Troubleshooting

### Build Issues
- Ensure Node.js version 18+ is specified in build settings
- Check that all dependencies are in `package.json`
- Verify build command is `npm run build`

### Runtime Issues
- Check environment variables are properly set
- Ensure `NODE_ENV=production` is configured
- Review deployment logs for specific errors

### Analytics Issues
- Google Analytics requires `VITE_GA_MEASUREMENT_ID` environment variable
- Create GA4 property at [analytics.google.com](https://analytics.google.com)
- Copy measurement ID (format: G-XXXXXXXXXX)

## Performance Optimization

The application is pre-optimized with:
- Code splitting and lazy loading
- Optimized images and assets
- Efficient bundle sizes
- CDN delivery through deployment platforms

## Security

- No sensitive data is stored client-side
- Environment variables are properly configured
- HTTPS is enforced by deployment platforms

## Support

For deployment issues:
1. Check the deployment platform's documentation
2. Review build and runtime logs
3. Ensure all configuration files are properly set up
4. Contact platform support if needed