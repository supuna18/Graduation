# Open Graph Image Instructions

## Required Image: `og-parcel.png`

For the WhatsApp/social media preview to work perfectly, create an image with these specifications:

### Image Specifications
- **Filename**: `og-parcel.png`
- **Location**: `public/og-parcel.png`
- **Dimensions**: 1200px × 630px (required for Open Graph)
- **Format**: PNG or JPG

### Suggested Design Elements

Create an attractive preview image showing:

1. **Background**: 
   - Dark indigo gradient (matching the app: #090D16 to #1E1B4B)

2. **Main Visual**: 
   - A luxury delivery parcel/box illustration
   - Champagne gold and rose pink accent colors
   - Glowing/premium feel

3. **Text Content**:
   ```
   📦 Special Graduation Shipment
   
   FOR: Rashmi Lakshitha
   TRACKING: IMBS-GRAD-2026
   ROUTE: Kegalle Balika ➔ SLIIT ➔ IMBS
   
   STATUS: Ready for Delivery ✨
   
   Tap to unbox your graduation surprise!
   ```

4. **Branding**:
   - "RashmiOS" logo or text
   - Premium/luxury aesthetic
   - Graduation cap emoji 🎓
   - Sparkles ✨

### Design Tools You Can Use

**Option 1 - Canva (Easiest):**
1. Go to canva.com
2. Create custom size: 1200 × 630 px
3. Use templates or design from scratch
4. Add background gradient
5. Add parcel/box graphics
6. Add the text content above
7. Download as PNG

**Option 2 - Figma:**
1. Create frame: 1200 × 630 px
2. Design with the elements above
3. Export as PNG at 2x for crisp quality

**Option 3 - Photoshop/GIMP:**
1. New canvas: 1200 × 630 px
2. Design with layers
3. Save as PNG

### Quick Canva Template Idea

Search for these on Canva:
- "Delivery package social media"
- "Premium unboxing"
- "Luxury gift box"

Customize with your colors and text!

### After Creating the Image

1. Save as `og-parcel.png`
2. Place in `public/` folder
3. Image will automatically be used for social sharing
4. Test with:
   - WhatsApp link preview
   - Facebook Debugger: https://developers.facebook.com/tools/debug/
   - Twitter Card Validator: https://cards-dev.twitter.com/validator

### Temporary Placeholder

If you don't have an image yet, the meta tags will still work but won't show a preview image. The title and description will still appear beautifully on WhatsApp!

### Update the URL

In `index.html`, update these lines with your actual deployed URL:
```html
<meta property="og:url" content="YOUR_DEPLOYED_URL_HERE" />
<meta property="og:image" content="YOUR_DEPLOYED_URL_HERE/og-parcel.png" />
<meta name="twitter:url" content="YOUR_DEPLOYED_URL_HERE" />
<meta name="twitter:image" content="YOUR_DEPLOYED_URL_HERE/og-parcel.png" />
```

Replace `YOUR_DEPLOYED_URL_HERE` with your actual URL (e.g., `https://rashmi-os.vercel.app`)

---

**Note**: The app works perfectly without this image! The parcel animation is built-in. This image is only for social media link previews.
