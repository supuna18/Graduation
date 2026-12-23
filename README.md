# RashmiOS - IMBS Graduation Celebration Portal 🎓

A modern, ultra-polished, responsive Web Operating System created as a surprise graduation gift for **Rashmi Lakshitha** celebrating her IMBS Graduation.

## 🎉 Features

- **Interactive Parcel Unboxing Intro** - Premium delivery parcel animation with shipping label
- **Android-Style Live Lock Screen** with real-time clock and fingerprint unlock
- **Interactive Home Screen** with live widgets and 6 unique apps
- **Milestones Timeline** - Journey from school to graduation
- **Grad Analytics Dashboard** - Data analyst easter egg with performance metrics
- **Photo Gallery** - Interactive memory viewer with swipe support
- **Heartfelt Letter** - Typewriter animation with personal message
- **Exam Stress Recycle Bin** - Fun stress-clearing feature
- **Digital Gift Voucher** - Celebratory graduation gift
- **WhatsApp/Social Share Ready** - Optimized Open Graph meta tags for beautiful link previews

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

## 📝 2-Minute Customization Guide

All customizable content is centralized in `src/config/rashmiData.ts`. You can easily modify:

### 1. Add Real Assets (Music, Wallpaper, Photos)

**Quick Setup:**
```
public/
├── music/
│   └── song.mp3                 ← Add "Shape of You" here
├── photos/
│   ├── 1.jpg                    ← Add your 3 photos here
│   ├── 2.jpg
│   └── 3.jpg
└── wallpaper.jpg                ← Add "Smiling Couple" wallpaper here
```

The app will automatically use them! No code changes needed.

**What happens:**
- ✅ Music player plays "Shape of You" by Ed Sheeran
- ✅ Beautiful couple wallpaper appears on all screens (blurred background)
- ✅ Your photos display in the gallery

**Without these files:** Elegant fallbacks are shown (no broken images!)

### 2. Customize Text Content

Edit `src/config/rashmiData.ts` to update:
- Letter content
- Photo captions and dates  
- Gift voucher details
- Any personal information

## ✨ Zoom & Responsive Fix

**Works perfectly at ANY browser zoom level:**
- ✅ 75%, 80%, 90%, 100%, 110%, 125%, 150%, 200%
- ✅ All content stays centered and aligned
- ✅ Mobile responsive completely maintained
- ✅ No overflow or cut-off issues

**Test it:** Press `Ctrl +` or `Ctrl -` to zoom in/out!

## 🎨 Tech Stack

- **React 18** + **Vite** + **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lucide React** for icons
- **Canvas Confetti** for celebrations

## 📱 Responsive Design

- **Mobile**: Android-style interface with gesture navigation
- **Desktop**: macOS-inspired window system with glassmorphism

## 🎓 Personalization

This OS celebrates:
- **Name**: Rashmi Lakshitha
- **Achievement**: IMBS Graduation
- **Education**: BBA (Hons.) Logistics & Supply Chain Management at SLIIT
- **Experience**: Data Analyst Intern at Ascent Business Solutions
- **School**: Kegalle Balika Vidyalaya

## 📄 License

Created with ❤️ as a graduation gift.

## 🎊 Deployment

Build the project and deploy to any static hosting service:

```bash
npm run build
# Deploy the 'dist' folder to Vercel, Netlify, GitHub Pages, etc.
```

---

**Happy Graduation, Rashmi! 🎓✨**
