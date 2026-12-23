# RashmiOS Setup Instructions

## Quick Start Guide

### Step 1: Install Dependencies

Open Command Prompt (not PowerShell) or use Windows Terminal with Command Prompt, then run:

```cmd
npm install
```

**OR** if you're using PowerShell, run this first to allow script execution for current session:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process
npm install
```

### Step 2: Run Development Server

```cmd
npm run dev
```

The app will open at `http://localhost:5173`

### Step 3: Customize Content (Optional - 2 minutes)

1. **Add Photos**: Copy your photos to `public/photos/` as `1.jpg`, `2.jpg`, `3.jpg`
2. **Add Music**: Add `song.mp3` to `public/music/`
3. **Edit Content**: Open `src/config/rashmiData.ts` and customize:
   - Letter text
   - Photo captions
   - Gift voucher details
   - Any other personal details

### Step 4: Build for Production

```cmd
npm run build
```

The production-ready files will be in the `dist/` folder.

### Step 5: Preview Production Build

```cmd
npm run preview
```

## 🎨 Project Structure

```
rashmi-os/
├── public/
│   ├── photos/          # Add photos here (1.jpg, 2.jpg, 3.jpg)
│   └── music/           # Add song.mp3 here
├── src/
│   ├── components/
│   │   ├── apps/        # All 6 app components
│   │   ├── AppGrid.tsx
│   │   ├── AppModal.tsx
│   │   ├── HomeScreen.tsx
│   │   └── LockScreen.tsx
│   ├── config/
│   │   └── rashmiData.ts  # ⭐ CUSTOMIZE HERE
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
└── README.md
```

## 🎯 Customization File

**`src/config/rashmiData.ts`** contains all customizable data:

- Personal information
- Education & career details
- Photo gallery array
- Letter content
- Music settings
- Gift voucher details
- Milestones timeline
- Analytics metrics
- Recycle bin items

## 🚀 Deployment Options

### Vercel (Recommended)
```cmd
npm install -g vercel
npm run build
vercel
```

### Netlify
```cmd
npm run build
# Drag and drop the 'dist' folder to Netlify
```

### GitHub Pages
```cmd
npm run build
# Push 'dist' folder to gh-pages branch
```

## ⚠️ Troubleshooting

### PowerShell Script Execution Error
If you see "running scripts is disabled", use Command Prompt instead, or run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process
```

### Port Already in Use
If port 5173 is busy:
```cmd
npm run dev -- --port 3000
```

### Module Not Found Errors
Delete node_modules and reinstall:
```cmd
rmdir /s /q node_modules
npm install
```

## 💝 Final Touch

After customizing, test on both desktop and mobile to see the responsive design in action!

**Happy Graduation, Rashmi! 🎓✨**
