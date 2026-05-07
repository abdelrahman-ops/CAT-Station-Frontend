# Session 1: Common Mistakes

## 1. Forgetting Closing Tags
```html
<!-- ❌ Wrong -->
<h1>Welcome
<p>Hello world

<!-- ✅ Correct -->
<h1>Welcome</h1>
<p>Hello world</p>
```
**Why it happens:** Beginners forget that most HTML tags come in pairs.
**Fix:** Always type the opening AND closing tag first, then fill content inside.

## 2. Mismatched Tags
```html
<!-- ❌ Wrong -->
<h1>Title</h2>

<!-- ✅ Correct -->
<h1>Title</h1>
```
**Why it happens:** Typo or copy-paste error.
**Fix:** Use VS Code's "Auto Rename Tag" extension.

## 3. Missing `alt` on Images
```html
<!-- ❌ Wrong -->
<img src="photo.jpg">

<!-- ✅ Correct -->
<img src="photo.jpg" alt="Team photo at the office">
```
**Why it happens:** Students think alt is optional.
**Explain:** "Blind users can't see images. alt describes the image for them."

## 4. Wrong File Paths
```html
<!-- ❌ Wrong (file is in images/ subfolder) -->
<img src="hero.png" alt="Hero">

<!-- ✅ Correct -->
<img src="images/hero.png" alt="Hero">
```
**Why it happens:** Students don't understand folder structure.
**Fix:** Draw the folder tree on the whiteboard.

## 5. Using `<br>` for Spacing
```html
<!-- ❌ Wrong -->
<h1>Title</h1>
<br><br><br>
<p>Content</p>

<!-- ✅ Correct (use CSS later) -->
<h1>Title</h1>
<p>Content</p>
```
**Why it happens:** They want visual space and don't know CSS yet.
**Explain:** "CSS controls spacing. HTML controls structure. Don't mix them."

## 6. Multiple `<h1>` Tags
```html
<!-- ❌ Wrong -->
<h1>Welcome</h1>
<h1>Features</h1>
<h1>Pricing</h1>

<!-- ✅ Correct -->
<h1>Welcome</h1>
<h2>Features</h2>
<h2>Pricing</h2>
```
**Why it happens:** Students think h1 = "big text."
**Explain:** "h1 is the MAIN title. Use h2 for sections. Think of it like a book — one title, many chapters."

## 7. Not Opening the Folder in VS Code
**Symptom:** Live Server doesn't work, paths break.
**Fix:** File → Open Folder → select the project folder.

## 8. Forgetting Quotes on Attributes
```html
<!-- ❌ Wrong -->
<a href=https://google.com>Google</a>

<!-- ✅ Correct -->
<a href="https://google.com">Google</a>
```

## 9. Using `target="blank"` Instead of `target="_blank"`
```html
<!-- ❌ Wrong -->
<a href="https://google.com" target="blank">Google</a>

<!-- ✅ Correct (note the underscore) -->
<a href="https://google.com" target="_blank">Google</a>
```

## 10. Nesting Block Elements Inside Inline Elements
```html
<!-- ❌ Wrong -->
<a href="#"><h2>Click me</h2></a>  <!-- technically allowed in HTML5 but confusing -->
<span><div>Content</div></span>    <!-- actually invalid -->

<!-- ✅ Better -->
<a href="#"><span>Click me</span></a>
```

