# Tandem ADA Widget - Integration Guide

## 📋 Table of Contents
1. [Build the Widget](#build-the-widget)
2. [Integration Methods](#integration-methods)
3. [Basic Implementation](#basic-implementation)
4. [Advanced Configuration](#advanced-configuration)
5. [Testing on Real Websites](#testing-on-real-websites)
6. [Troubleshooting](#troubleshooting)

---

## Build the Widget

### Step 1: Build Production Bundle
```bash
cd /Users/Hamid/Documents/Tandem-ada/tandem-ada
npm run build
```

This creates a `dist/` folder with production-ready files.

### Step 2: Check the Files
```bash
ls -la dist/
```

You'll see:
- `dist/index.html` - Demo page (optional)
- `dist/assets/` - Contains the bundled widget JS and CSS

---

## Integration Methods

### **Method 1: Simple Script Tag (Recommended for Testing)**

Add a single line to any website's HTML:

```html
<!-- At the end of <body> tag -->
<script src="https://your-domain.com/dist/tandem.min.js"></script>
```

Then initialize with:
```html
<script>
  window.tandemADA.init();
</script>
```

---

### **Method 2: NPM Package (For React Apps)**

```bash
npm install tandem-ada-widget
```

```tsx
import { TandemWidget } from 'tandem-ada-widget';

export default function App() {
  return (
    <>
      <YourContent />
      <TandemWidget position="bottom-right" />
    </>
  );
}
```

---

## Basic Implementation

### **Simplest Setup (Copy-Paste)**

1. **Build the widget:**
```bash
npm run build
```

2. **Host the file** (copy `dist/tandem.min.js` to your server)

3. **Add to your website:**
```html
<!DOCTYPE html>
<html>
<head>
  <title>My Website</title>
</head>
<body>
  <!-- Your website content -->
  <h1>Welcome to My Website</h1>
  <p>This is my website with accessibility features.</p>

  <!-- Add this at the end of body -->
  <script src="/path/to/tandem-widget.js"></script>
  <script>
    window.tandemADA.init();
  </script>
</body>
</html>
```

---

## Advanced Configuration

### **Configuration Options**

```html
<script>
  window.tandemADA.init({
    position: 'bottom-right',        // top-left, top-right, bottom-left, bottom-right, center
    domain: 'example.com',           // Your website domain (optional)
    locale: 'en',                    // en, es, fr
    persistSettings: true            // Save user preferences (default: true)
  });
</script>
```

### **Example with Custom Position**

```html
<script>
  window.tandemADA.init({
    position: 'bottom-left',
    locale: 'es'  // Spanish
  });
</script>
```

---

## Testing on Real Websites

### **Quick Test: Local Development**

1. **Start development server:**
```bash
npm run dev
```
Opens at: `http://localhost:5173`

2. **Test the widget:**
   - Click the widget button
   - Test all features:
     - Font size adjustment
     - Font family toggle (Dyslexic)
     - Color filters (7 options)
     - Reading guide
     - Highlight headings/links
     - Big cursor
     - Stop animations
   - Test language switching
   - Test on mobile (use DevTools or physical device)

### **Test on External Website**

#### **Option A: Using GitHub Pages or Netlify**

1. **Deploy to production:**
```bash
npm run build
```

2. **Upload dist/ to your server** or deploy to:
   - **GitHub Pages** (free)
   - **Netlify** (free)
   - **Vercel** (free)

3. **Get public URL:** e.g., `https://tandem-widget.netlify.app`

4. **Test on any website** by opening browser console and:
```javascript
// Create a script element
const script = document.createElement('script');
script.src = 'https://tandem-widget.netlify.app/tandem.min.js';
document.body.appendChild(script);

// Wait 2 seconds for widget to load
setTimeout(() => {
  window.tandemADA.init({
    position: 'bottom-right'
  });
}, 2000);
```

#### **Option B: Local Testing with Live Server**

1. **Install Live Server extension** in VS Code

2. **Right-click `dist/` folder → Open with Live Server**

3. **Get local URL:** e.g., `http://localhost:5500`

4. **Test on localhost websites** or any external site

#### **Option C: Test on Real Website (Simple)**

1. **Host your widget:**
```bash
npm run build
# Upload dist/tandem.min.js to any hosting (Netlify, Vercel, GitHub Pages, etc.)
```

2. **Create test HTML file:**
```html
<!DOCTYPE html>
<html>
<head>
  <title>Tandem Widget Test</title>
  <style>
    body { font-family: Arial; margin: 20px; }
    .content { max-width: 1200px; }
  </style>
</head>
<body>
  <div class="content">
    <h1>My Test Website</h1>
    <h2>Section 1: Introduction</h2>
    <p>This is a paragraph with a <a href="#">link</a> for testing link highlights.</p>
    
    <h2>Section 2: Features</h2>
    <ul>
      <li>Feature 1</li>
      <li>Feature 2</li>
      <li>Feature 3</li>
    </ul>

    <h2>Section 3: More Content</h2>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
  </div>

  <!-- Add the Tandem widget -->
  <script src="https://YOUR-HOSTED-URL/tandem.min.js"></script>
  <script>
    window.tandemADA.init({
      position: 'bottom-right',
      locale: 'en'
    });
  </script>
</body>
</html>
```

3. **Open in browser and test all features:**
   - ✅ Text size adjustment
   - ✅ Dyslexic font
   - ✅ Color filters
   - ✅ Highlight headings (h1, h2, h3, etc.)
   - ✅ Highlight links
   - ✅ Reading guide on text
   - ✅ Big cursor
   - ✅ Stop animations
   - ✅ Language switching
   - ✅ Reset settings
   - ✅ Mobile responsiveness

---

## Step-by-Step Testing Checklist

### **Desktop Testing**
- [ ] Widget button appears in bottom-right
- [ ] Click button opens menu
- [ ] Adjust font size - text on page increases
- [ ] Switch to dyslexic font - font changes visibly
- [ ] Select color filter - page changes colors
- [ ] Toggle highlight headings - headings get highlighted
- [ ] Toggle highlight links - links get highlighted
- [ ] Enable reading guide - tunnel appears on page
- [ ] Toggle big cursor - cursor changes size
- [ ] Toggle stop animations - animations stop
- [ ] Switch language - menu text changes
- [ ] Click reset - all settings go back to default
- [ ] Click footer link - opens Tandem website

### **Mobile Testing (< 640px)**
- [ ] Widget button is visible
- [ ] Menu opens and is centered
- [ ] Menu width is responsive (95% viewport)
- [ ] No horizontal scrolling
- [ ] All buttons are easy to tap (large enough)
- [ ] Menu height is manageable (max 85vh)
- [ ] Scrolling inside menu works smoothly
- [ ] All features work on mobile

### **Accessibility Testing**
- [ ] Tab key navigates through all buttons
- [ ] Screen reader announces button labels
- [ ] Screen reader announces menu title
- [ ] Focus indicators are visible
- [ ] Keyboard users can close menu (Escape or click close)
- [ ] ARIA labels are present and descriptive
- [ ] Zoom to 200% - widget still works

---

## Quick Start: CDN Integration

### **For WordPress:**
Add to theme's `footer.php` before closing `</body>`
```html
<script src="https://your-hosted-widget.com/tandem.min.js"></script>
<script>
  if (window.tandemADA) {
    window.tandemADA.init({
      position: 'bottom-right'
    });
  }
</script>
```

### **For Shopify:**
Add to theme's `theme.liquid` file
```html
<script src="https://your-hosted-widget.com/tandem.min.js"></script>
<script>
  document.addEventListener('DOMContentLoaded', function() {
    if (window.tandemADA) {
      window.tandemADA.init({ position: 'bottom-right' });
    }
  });
</script>
```

### **For Static HTML:**
```html
<!-- Just add at the end of body -->
<script src="https://your-hosted-widget.com/tandem.min.js"></script>
<script>window.tandemADA.init();</script>
```

---

## Troubleshooting

### **Widget Not Appearing**
1. Check browser console for errors: `F12` → Console tab
2. Verify script URL is correct
3. Check if `window.tandemADA` is defined: `console.log(window.tandemADA)`
4. Ensure website allows external scripts (no CSP restrictions)

### **Styling Issues**
1. Clear browser cache: `Ctrl+Shift+Del` or `Cmd+Shift+Del`
2. Hard refresh: `Ctrl+F5` or `Cmd+Shift+R`
3. Check for CSS conflicts with website styles

### **Mobile Issues**
- Zoom to 100% (dev tools mobile mode)
- Test width on different screen sizes: 320px, 480px, 768px
- Check console for width calculation errors

### **Feature Not Working**
1. Open DevTools (F12)
2. Go to Console tab
3. Check for red error messages
4. Copy error and debug

---

## Example: Full Test Website

Save this as `test-widget.html` and open in browser:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tandem ADA Widget - Test Page</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
    .header { background: linear-gradient(135deg, #003a5d 0%, #004a7a 100%); color: white; padding: 40px 20px; text-align: center; }
    .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
    h1 { margin: 20px 0 10px; color: #003a5d; }
    h2 { margin: 15px 0 10px; color: #004a7a; }
    p { margin: 10px 0; }
    a { color: #003a5d; text-decoration: underline; }
    ul { margin: 15px 0 15px 30px; }
    .feature-box { background: #f0f4f8; padding: 20px; margin: 15px 0; border-radius: 8px; border-left: 4px solid #003a5d; }
    .instructions { background: #e8f4f8; padding: 20px; margin: 20px 0; border-radius: 8px; }
    code { background: #f4f4f4; padding: 2px 6px; border-radius: 3px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>🎯 Tandem ADA Widget Test Page</h1>
    <p>Test the accessibility widget on this page</p>
  </div>

  <div class="container">
    <div class="instructions">
      <h2>How to Test:</h2>
      <ol>
        <li>Look for the accessibility widget button (bottom-right corner)</li>
        <li>Click the button to open the widget menu</li>
        <li>Try each feature and notice the changes on this page</li>
        <li>Test on mobile - open DevTools and select phone view (F12)</li>  
        <li>Close and reopen - settings should persist</li>
      </ol>
    </div>

    <h2>Feature Test Section</h2>
    <div class="feature-box">
      <h3>Test Highlight Headings</h3>
      <p>Enable <code>Highlight Headings</code> in the widget to see this heading get highlighted.</p>
    </div>

    <div class="feature-box">
      <h3>Test Highlight Links</h3>
      <p>Enable <code>Highlight Links</code> to see this <a href="javascript:void(0)">test link</a> and this <a href="javascript:void(0)">another link</a> get highlighted.</p>
    </div>

    <div class="feature-box">
      <h3>Font Size & Dyslexic Font</h3>
      <p>Use the slider to increase text size and toggle the dyslexic font option to see the font change throughout this page.</p>
    </div>

    <div class="feature-box">
      <h3>Color Filters</h3>
      <p>Try different color filters: Dark Contrast, Light Contrast, High Contrast, High Saturation, Low Saturation, and Monochrome. The entire page will change!</p>
    </div>

    <div class="feature-box">
      <h3>Reading Guide</h3>
      <p>Enable the Reading Guide to see a focus tunnel that helps you read one line at a time. Move your mouse to test it (if the feature is enabled).</p>
    </div>

    <div class="feature-box">
      <h3>Big Cursor</h3>
      <p>Enable the Big Cursor option to see a larger, custom cursor on the page. Hover over different elements to see the cursor change.</p>
    </div>

    <h2>Sample Content for Testing</h2>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliqua consequat.</p>

    <h2>Another Section</h2>
    <p>Try hovering over <a href="javascript:void(0)">this link</a> and <a href="javascript:void(0)">this link too</a> with Big Cursor enabled.</p>

    <h2>List Example</h2>
    <ul>
      <li>First item</li>
      <li>Second item</li>
      <li>Third item</li>
      <li>Fourth item</li>
    </ul>
  </div>

  <!-- Tandem ADA Widget -->
  <script src="http://localhost:5173/dist/tandem.min.js"></script>
  <script>
    document.addEventListener('DOMContentLoaded', function() {
      if (window.tandemADA) {
        window.tandemADA.init({
          position: 'bottom-right',
          locale: 'en'
        });
      } else {
        console.warn('Tandem ADA widget failed to load');
      }
    });
  </script>
</body>
</html>
```

---

## Deployment Options

### **Free Hosting Options:**

1. **Netlify** (Recommended)
   - Drag & drop your `dist/` folder
   - Get automatic HTTPS
   - Easy to update

2. **GitHub Pages**
   - Push to `gh-pages` branch
   - Auto-deployed for free
   - Great for open-source

3. **Vercel**
   - Push code to GitHub
   - Automatic deployments
   - Excellent performance

4. **Firebase Hosting**
   - Free tier
   - Good for production use

---

## Next Steps

1. ✅ Run `npm run build`
2. ✅ Host the `dist/` folder to a server
3. ✅ Get your widget URL
4. ✅ Add script tag to test website
5. ✅ Test all features
6. ✅ Deploy to production

**Questions?** Check the browser console for error messages.

Good luck! 🚀
