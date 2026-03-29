# Deployment Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` to see the site.

### 3. Build for Production
```bash
npm run build
```

## Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2: GitHub Integration (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"

### Environment Variables
No environment variables needed for basic deployment.

### Custom Domain
After deployment:
1. Go to your project settings in Vercel
2. Navigate to "Domains"
3. Add `www.mrbiggsbargrill.com` (or your custom domain)
4. Follow DNS configuration instructions

## What's Included

✅ **Home Page** - Hero section, today's specials, upcoming events, menu highlights
✅ **Menu Page** - Full menu with filtering by category
✅ **Events Page** - Calendar with Drag Race viewing parties highlighted
✅ **About Page** - Story, values, location, hours
✅ **Order Page** - Direct links to Grubhub/Seamless/Phone ordering
✅ **SEO** - Sitemap, robots.txt, meta tags
✅ **Responsive** - Mobile-first design
✅ **Animations** - Framer Motion throughout
✅ **Performance** - Optimized for speed

## Next Steps

1. **Add Real Images**: Replace placeholder images with actual food photography
2. **Update Content**: Fill in the "Our Story" section with actual history
3. **Connect Analytics**: Add Google Analytics tracking code
4. **Social Media**: Add Instagram/Facebook feed integration (optional)
5. **Toast Integration**: If available, integrate Toast POS API for direct ordering

## Performance Tips

- Images should be optimized (WebP format recommended)
- Use Next.js Image component for automatic optimization
- Consider adding a CDN for static assets
- Monitor Core Web Vitals in Vercel dashboard

## Support

For issues or questions, check:
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

