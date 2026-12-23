# Assets Guide - How to Add Your Files

## 🖼️ Background Wallpaper (SEPARATE from Gallery)

### Add "Smiling Couple in Sunlit Park" as Background:
1. Get your couple photo
2. Rename it to: `wallpaper.jpg`
3. Place it in: `public/wallpaper.jpg` (NOT in photos folder!)

**What happens:**
- Appears as blurred background on ALL screens (Parcel, Lock, Home)
- Automatic blur + dark overlay (so text is readable)
- Professional, polished look

**Location:**
```
public/
└── wallpaper.jpg  ← Couple photo HERE (background)
```

---

## 📸 Gallery Photos (SEPARATE from Wallpaper)

### Add Photos to Memories Gallery:
1. Get your 3 photos
2. Rename them to: `1.jpg`, `2.jpg`, `3.jpg`
3. Place them in: `public/photos/` folder

**What happens:**
- These photos appear ONLY in the Memories app gallery
- Full-size display with navigation
- Captions and dates

**Location:**
```
public/
└── photos/
    ├── 1.jpg  ← Gallery photo 1
    ├── 2.jpg  ← Gallery photo 2
    └── 3.jpg  ← Gallery photo 3
```

---

## 🎵 Music File

### Add Shape of You Song:
1. Download "Shape of You" song as MP3
2. Rename it to: `song.mp3`
3. Place it in: `public/music/song.mp3`

The music player will automatically play it!

---

## 📂 Complete Structure

```
public/
├── music/
│   └── song.mp3          ← Shape of You (music player)
├── photos/
│   ├── 1.jpg             ← Gallery photo 1
│   ├── 2.jpg             ← Gallery photo 2
│   └── 3.jpg             ← Gallery photo 3
└── wallpaper.jpg         ← Couple photo (background on all screens)
```

**KEY DIFFERENCE:**
- `wallpaper.jpg` = Background on all screens (blurred)
- `photos/1.jpg, 2.jpg, 3.jpg` = Gallery photos (full display in Memories app)

---

## 📝 Update Photo Captions

After adding gallery photos, update their captions:

**File:** `src/config/rashmiData.ts`

```typescript
photos: [
  {
    id: 1,
    src: "/photos/1.jpg",
    caption: "Your caption here",  // ← Change this
    date: "2024"                   // ← Change this
  },
  // ... etc
]
```

---

## ✅ File Format Recommendations

- **Music**: MP3 (best compatibility)
- **Photos**: JPG (smaller file size) or PNG (better quality)
- **Wallpaper**: JPG (recommended for photos)

---

That's it! The app will automatically load your files! 🎉
