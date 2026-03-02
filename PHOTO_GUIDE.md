# 📸 Inline Photo Guide for Gallery Modal

## ✨ How to Add Images INLINE (No External Files Needed!)

You can add images directly in the code using **2 methods**:

---

## 🌐 METHOD 1: Using Online Image URLs (Easiest!)

### Step 1: Upload Your Photos Online
Upload your photos to any free image hosting service:
- **Imgur** (https://imgur.com) - Recommended!
- **Google Drive** (set to public)
- **GitHub** (if you have a repo)

### Step 2: Get Direct Image Links
After uploading, right-click the image → "Copy image address"

Example URL: `https://i.imgur.com/abc123.jpg`

### Step 3: Paste URLs in script.js

Open `script.js` and replace the placeholder URLs:

```javascript
'deans-list': {
  title: 'University of the Visayas - Toledo Campus Choir',
  description: 'Active member of the UV Toledo Campus Choir...',
  images: [
    'https://i.imgur.com/YOUR_IMAGE_1.jpg',  // ← Paste your URL here
    'https://i.imgur.com/YOUR_IMAGE_2.jpg',  // ← Paste your URL here
    'https://i.imgur.com/YOUR_IMAGE_3.jpg'   // ← Paste your URL here
  ]
},
```

**That's it!** The modal will load your images from the web.

---

## 💾 METHOD 2: Using Base64 Encoding (Fully Offline!)

Base64 lets you embed images **directly in the code** - no external files or internet needed!

### Step 1: Convert Your Image to Base64

**Option A - Online Converter:**
1. Go to https://www.base64-image.de/
2. Upload your image
3. Click "Copy image" or "Copy code"

**Option B - PowerShell Command:**
```powershell
# Convert an image to base64
[Convert]::ToBase64String([IO.File]::ReadAllBytes("C:\path\to\your\image.jpg"))
```

### Step 2: Paste Base64 Code

The base64 string will look like this (very long!):
```
data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBD...
```

### Step 3: Add to script.js

```javascript
'deans-list': {
  title: 'University of the Visayas - Toledo Campus Choir',
  description: 'Active member...',
  images: [
    'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBD...',  // Very long string
    'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBD...',  // Very long string
    'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/2wBD...'   // Very long string
  ]
},
```

---

## 📝 Complete Example Using URLs

Here's how to edit your `script.js` file (around line 124):

```javascript
const achievementData = {
  'deans-list': {
    title: 'University of the Visayas - Toledo Campus Choir',
    description: 'Active member of the UV Toledo Campus Choir...',
    images: [
      'https://i.imgur.com/aBc123.jpg',  // ← Your choir photo 1
      'https://i.imgur.com/dEf456.jpg',  // ← Your choir photo 2
      'https://i.imgur.com/gHi789.jpg'   // ← Your choir photo 3
    ]
  },
  'hackathon': {
    title: 'NCII - Computer Systems Servicing',
    description: 'Successfully completed NCII...',
    images: [
      'https://i.imgur.com/jKl012.jpg',  // ← Your NCII photo 1
      'https://i.imgur.com/mNo345.jpg',  // ← Your NCII photo 2
      'https://i.imgur.com/pQr678.jpg'   // ← Your NCII photo 3
    ]
  },
  // ... continue for all achievements
};
```

---

## 🎯 Quick Reference - Where to Add Each Photo

Edit `script.js` at these lines:

| Achievement | Line # | Photos to Add |
|------------|--------|---------------|
| **UV Choir** | ~129 | 3 URLs or base64 strings |
| **NCII Certification** | ~138 | 3 URLs or base64 strings |
| **E-commerce** | ~147 | 3 URLs or base64 strings |
| **MockMate** | ~156 | 3 URLs or base64 strings |
| **Mining Tour** | ~165 | 3 URLs or base64 strings |
| **Arduino Robotics** | ~174 | 3 URLs or base64 strings |
| **Rubik's Cube** | ~183 | 3 URLs or base64 strings |

---

## ⚠️ Important Notes

### For URLs:
- ✅ Must be direct image links (ending in .jpg, .png, etc.)
- ✅ Images must be publicly accessible
- ✅ Fast and doesn't bloat your code
- ❌ Requires internet connection to view

### For Base64:
- ✅ Works completely offline
- ✅ Images embedded in code
- ✅ No external dependencies
- ❌ Makes your file very large
- ❌ Harder to update images later

---

## 🚀 Testing

After adding your images:

1. Save `script.js`
2. Open `index.html` in your browser
3. Click any achievement card
4. Your 3 photos should appear in the modal!

---

## 💡 Pro Tip - Recommended Approach

**Best:** Use **Imgur URLs** for quick and easy setup:
1. Upload all 21 photos to Imgur
2. Get the direct links
3. Paste them in script.js
4. Done! Clean code and fast loading.

---

Need help? Just click on any achievement - the placeholders are already working so you can test the modal functionality right now!

