# RashmiOS Testing Guide 🧪

## Manual Testing Checklist

### 🔐 Lock Screen Testing

- [ ] **Clock Updates**
  - Clock shows correct time
  - Updates every second
  - Date is accurate
  - Format is HH:MM in 24-hour

- [ ] **Status Bar**
  - Shows "IMBS-5G" signal
  - Shows "100% Proud ❤️" battery
  - Time displayed correctly

- [ ] **Notification Card**
  - Glass effect visible
  - Graduation emoji displays
  - Text readable: "Congratulations, Rashmi Lakshitha!"

- [ ] **Fingerprint Button**
  - Pulsing glow animation visible
  - Hover effect works
  - Click triggers:
    - ✓ Soft chime sound plays
    - ✓ Confetti burst (champagne & rose colors)
    - ✓ Smooth transition to home screen

---

### 🏠 Home Screen Testing

- [ ] **Status Bar**
  - "RashmiOS v1.0" visible on left
  - Live clock updating on right
  - WiFi and battery icons present
  - Glass effect applied

- [ ] **Background Animations**
  - Aurora blobs moving slowly
  - Rose and champagne gradients visible
  - Smooth, non-distracting motion

- [ ] **Clock & Greeting Widget**
  - Live clock ticking
  - Date accurate
  - "Happy IMBS Graduation! 🎓" message
  - "Rashmi Lakshitha" name displayed
  - Weather widget: "24°C • Bright Future Ahead"

- [ ] **Music Player Widget**
  - Shows player interface
  - Play button visible
  - If no music file:
    - ✓ Shows fallback message
    - ✓ No errors in console
  - If music file exists:
    - ✓ Plays on click
    - ✓ Pauses correctly
    - ✓ Equalizer bars animate when playing
    - ✓ All 20 bars animating

- [ ] **Quote Widget**
  - Quote displays correctly
  - Attribution shown
  - Glass effect applied

- [ ] **App Grid**
  - All 6 apps visible
  - Icons display with gradients
  - App names and extensions shown
  - Red badge (5) on Exam Stress app
  - Hover effects work (scale up)
  - Staggered entrance animation

- [ ] **Bottom Dock**
  - 4 quick access icons
  - Glass effect
  - Android gesture bar below
  - Hover effects work
  - Lock button returns to lock screen

---

### 📱 App Testing

#### 1. Milestones.app

- [ ] Opens smoothly
- [ ] Timeline displays vertically
- [ ] 4 milestones present:
  - Kegalle Balika Vidyalaya
  - SLIIT Business School
  - Ascent Business Solutions  
  - IMBS Graduation (Today!)
- [ ] Today's milestone highlighted:
  - Ring border visible
  - "Unlocked Today!" badge present
- [ ] Icons display correctly
- [ ] Gradient backgrounds on icons
- [ ] Celebration footer appears
- [ ] Staggered entrance animation
- [ ] Close button works

#### 2. Grad_Analytics.exe

- [ ] Opens smoothly
- [ ] 4 metric cards display:
  - Resilience: 100%
  - Supply Chain Mastery: 100%
  - Data-Driven Brilliance: 99.9%
  - Pride Level: ∞
- [ ] Progress bars animate from 0 to value
- [ ] Infinity symbol displays correctly
- [ ] Shimmer effect on infinity bar
- [ ] Summary cards show:
  - 4 Years of Excellence
  - 100% Dedication Level
  - ∞ Future Potential
- [ ] Achievement banner displays
- [ ] All animations smooth
- [ ] Close button works

#### 3. Memories.gallery

- [ ] Opens smoothly
- [ ] Main photo area displays
- [ ] Navigation buttons (prev/next) visible
- [ ] Photo counter shows (e.g., "1 / 3")
- [ ] If photos missing:
  - ✓ Elegant placeholder shows
  - ✓ Photo info displayed
  - ✓ Instructions visible
  - ✓ No broken image icons
- [ ] If photos present:
  - ✓ Images load correctly
  - ✓ Smooth transitions between photos
  - ✓ Captions display
  - ✓ Dates display
- [ ] Thumbnail strip at bottom
- [ ] Current photo highlighted with ring
- [ ] Clicking thumbnails works
- [ ] Swipe works (on mobile)
- [ ] Close button works

#### 4. For_Rashmi.txt

- [ ] Opens smoothly
- [ ] Heart icon displays
- [ ] Title shows: "For Rashmi Lakshitha"
- [ ] Typewriter animation starts:
  - Text appears character by character
  - Blinking cursor visible
- [ ] "Skip Animation" button present
- [ ] Skip button works (shows all text)
- [ ] After animation/skip:
  - Full letter visible
  - Signature in handwritten font (Caveat)
  - Decorative emojis at bottom
- [ ] Letter content is complete
- [ ] Proper line breaks
- [ ] Close button works

#### 5. Exam_Stress (Recycle Bin)

- [ ] Opens smoothly
- [ ] 5 files displayed:
  - Supply_Chain_CaseStudies.zip
  - Late_Night_Assignments.pdf
  - Viva_Panic.exe
  - Group_Project_Drama.docx
  - Exam_Anxiety.tmp
- [ ] File icons match types
- [ ] Sizes displayed (MB)
- [ ] Summary shows total (5 files, 549 MB)
- [ ] "Empty Trash" button visible
- [ ] Clicking Empty Trash:
  - ✓ Items shake/animate
  - ✓ Items disappear (staggered)
  - ✓ Confetti burst
  - ✓ Success message appears
  - ✓ App icon badge clears
- [ ] Empty state shows celebration
- [ ] Close button works

#### 6. Grad_Gift.apk

- [ ] Opens smoothly
- [ ] Gift box emoji (🎁) displays
- [ ] Gift box floating animation
- [ ] Voucher card displays with:
  - Decorative corner borders
  - "Graduation Gift Voucher" title
  - Amount text
  - Personal message
  - Valid until date
  - Recipient: Rashmi Lakshitha
- [ ] "Claim Gift" button visible
- [ ] Clicking Claim Gift:
  - ✓ Continuous confetti (3 seconds)
  - ✓ Random angles and positions
  - ✓ Multiple colors
  - ✓ Success screen appears
- [ ] Claimed state shows:
  - Green checkmark icon
  - "Gift Claimed! 🎉" message
  - Confirmation text
  - Celebration emojis
- [ ] Close button works

---

### 🪟 Modal System Testing

- [ ] **Opening**
  - Smooth scale-up animation
  - Spring physics feel
  - Backdrop blur appears

- [ ] **Window Controls**
  - App icon and title in header
  - Minimize button (desktop)
  - Maximize button (desktop)
  - Close button (all devices)
  - Close button hover effect (red)

- [ ] **Content**
  - Glass morphism effect
  - Scrolls if content overflows
  - No layout issues

- [ ] **Closing**
  - X button works
  - Clicking backdrop closes
  - Smooth scale-down animation
  - Returns to home screen

---

### 📱 Responsive Design Testing

#### Mobile (Portrait)

- [ ] Lock screen fits perfectly
- [ ] No horizontal scroll
- [ ] Fingerprint button accessible
- [ ] Home screen widgets stack vertically
- [ ] App grid responsive (2 columns)
- [ ] Bottom dock visible
- [ ] Gesture bar present
- [ ] Apps open in full-width modal
- [ ] Modal height respects 85dvh
- [ ] All text readable
- [ ] Touch targets adequate size
- [ ] Photo gallery swipe works

#### Mobile (Landscape)

- [ ] Layout adapts correctly
- [ ] No content cut off
- [ ] Still usable and readable

#### Tablet

- [ ] Uses appropriate breakpoints
- [ ] App grid shows 3 columns
- [ ] Widgets have good spacing
- [ ] Touch interactions work

#### Desktop

- [ ] Two-column layout (widgets left, apps right)
- [ ] Centered max-width container
- [ ] Apps open in windowed modals
- [ ] Window controls visible
- [ ] Hover effects work
- [ ] Cursor changes appropriately
- [ ] Adequate spacing

---

### 🎨 Visual Polish Testing

- [ ] **Colors**
  - Midnight indigo background
  - Champagne gold accents
  - Rose pink accents
  - Consistent color palette

- [ ] **Typography**
  - Plus Jakarta Sans loads (UI)
  - Playfair Display loads (headers)
  - Caveat loads (signature)
  - JetBrains Mono loads (clock/data)
  - Text is readable
  - Proper font weights

- [ ] **Glass Effects**
  - Backdrop blur visible
  - Subtle borders
  - Proper transparency
  - Layering correct

- [ ] **Animations**
  - Smooth 60fps
  - No jank or stuttering
  - Spring physics feel natural
  - Timing feels right

---

### 🔊 Audio Testing

- [ ] **Unlock Chime**
  - Plays on fingerprint click
  - Pleasant tone (800Hz sine wave)
  - Not too loud
  - Fades out smoothly
  - No audio errors if blocked

- [ ] **Music Player**
  - If file present:
    - ✓ Loads without errors
    - ✓ Plays clearly
    - ✓ Volume at 30% (not too loud)
    - ✓ Loops correctly
  - If no file:
    - ✓ Graceful fallback
    - ✓ No console errors

---

### 🎉 Confetti Testing

- [ ] **Unlock Confetti**
  - Fires on fingerprint unlock
  - Champagne and rose colors
  - Good particle count (~100)
  - Origin point correct
  - Spread looks natural

- [ ] **Empty Trash Confetti**
  - Fires when trash empties
  - Green color included
  - Good celebration feel

- [ ] **Gift Claim Confetti**
  - Continuous burst (3 seconds)
  - Random angles
  - Random positions
  - Multiple colors
  - Looks exciting

---

### 🐛 Error Handling Testing

- [ ] **Missing Photos**
  - Elegant placeholder shows
  - No broken image icons
  - Instructions display
  - App still usable

- [ ] **Missing Music**
  - Fallback message shows
  - Player widget still looks good
  - No console errors
  - Other features work

- [ ] **Browser Autoplay Block**
  - Music handles gracefully
  - No crash or error
  - User can try again

---

### ⚡ Performance Testing

- [ ] Initial load is fast (< 3 seconds)
- [ ] Animations are smooth (60fps)
- [ ] No memory leaks
- [ ] Clock updates don't cause lag
- [ ] App switching is instant
- [ ] No console errors
- [ ] No console warnings (or acceptable)

---

### 🌐 Browser Compatibility Testing

Test in multiple browsers:

- [ ] **Chrome** (Windows/Mac/Android)
  - All features work
  - Smooth performance

- [ ] **Firefox** (Windows/Mac)
  - All features work
  - Smooth performance

- [ ] **Safari** (Mac/iOS)
  - All features work
  - Smooth performance
  - No iOS-specific issues

- [ ] **Edge** (Windows)
  - All features work
  - Smooth performance

- [ ] **Mobile Chrome** (Android)
  - Touch interactions work
  - Gestures work
  - 100dvh works correctly

- [ ] **Mobile Safari** (iOS)
  - Touch interactions work
  - 100dvh works correctly
  - No toolbar overlap

---

## Build Testing

```bash
# Test production build
npm run build

# Check for errors
# Should complete with:
# ✓ built in XXXXms
# No TypeScript errors
# No CSS errors
# No warnings (or acceptable ones)

# Preview production build
npm run preview

# Test in preview (port 4173)
# Repeat all manual tests above
```

---

## TypeScript Checking

```bash
# Run TypeScript compiler check
npx tsc --noEmit

# Should show:
# ✓ No errors found
```

---

## Customization Testing

After customizing `rashmiData.ts`:

- [ ] Save file
- [ ] No TypeScript errors
- [ ] Dev server updates (Vite HMR)
- [ ] Changes reflect immediately
- [ ] No console errors

---

## Final Pre-Launch Checklist ✅

- [ ] All manual tests passed
- [ ] Tested on mobile device
- [ ] Tested on desktop
- [ ] No console errors
- [ ] Build succeeds (`npm run build`)
- [ ] TypeScript check passes
- [ ] Photos added (or placeholders work)
- [ ] Music added (or fallback works)
- [ ] Letter content is correct
- [ ] Gift details are correct
- [ ] Deployed successfully
- [ ] Deployment URL works
- [ ] SSL/HTTPS working
- [ ] Shared with someone for feedback

---

## Known Acceptable Warnings

These warnings are OK and expected:

1. React 18 strict mode double renders in dev
2. Vite optimizing dependencies on first run
3. Browser autoplay policy messages (handled gracefully)

---

## If You Find Issues

### Quick Fixes:

**Clock not updating:**
- Check browser console for errors
- Ensure useEffect cleanup

**Animations janky:**
- Check browser performance
- Test in different browser
- Reduce motion in browser settings?

**Photos not loading:**
- Check file names (case-sensitive)
- Check file paths in rashmiData.ts
- Ensure files in public/photos/

**Music not playing:**
- Check browser autoplay policy
- Try clicking after interaction
- Check file format (MP3 recommended)

**Build fails:**
- Delete node_modules
- Run `npm install` again
- Check TypeScript errors

---

**Testing complete! Ready for the big reveal! 🎓✨**
