# Session 1: Detailed Session Plan

## Timeline (3 Hours)

### 0:00 – 0:20 | Opening: Welcome & The Big Reveal 🎬
**Energy: 🔥 HIGH**

- Welcome students to CAT Station Frontend Track
- Quick round: "What do you hope to build by the end?"
- **THE HOOK**: Show the FlowSpace Figma design on the projector
  - Walk through every section: hero, features, pricing, testimonials, FAQ, contact
  - Say: *"By Session 7, YOUR version of this will be live on the internet."*
- Quick overview of the 7-session journey
- Show the project evolution: "Session 1 we build the skeleton, Session 2 we paint it..."

### 0:20 – 0:40 | How The Web Works 🌐
**Energy: 📖 MEDIUM**

**Concepts to cover:**
1. **Client-Server Model**
   - Analogy: "You (client/browser) order food (request) at a restaurant (server). The kitchen prepares it and sends it back (response)."
   - Browser sends a request → Server responds with files (HTML, CSS, JS)
   
2. **The Three Languages**
   - HTML = Structure (skeleton/bones)
   - CSS = Style (clothes/paint)
   - JavaScript = Behavior (brain/muscles)
   - Show a website → Disable CSS → Disable JS → "See? HTML is always the foundation."

3. **How a URL works**
   - Protocol (https) → Domain (google.com) → Path (/search)

**Interactive Question:**
> "When you type google.com and press Enter, what happens? Who can guess the steps?"

### 0:40 – 0:50 | Environment Setup 🛠️
**Energy: 💻 PRACTICAL**

Step-by-step:
1. Open VS Code (ensure all students have it installed)
2. Install extensions:
   - **Live Server** — instant preview in browser
   - **Prettier** — auto-format code
   - **Auto Rename Tag** — rename matching tags
3. Create project folder: `flowspace/`
4. Create first file: `index.html`
5. Type `!` + Tab → HTML5 boilerplate appears
6. Right-click → "Open with Live Server"
7. **WOW MOMENT**: Students see their empty page in the browser

**Common Issue:** Students might not see Live Server option → Make sure they opened the FOLDER, not just the file.

### 0:50 – 1:20 | HTML Foundations 📝
**Energy: 📖→💻 THEORY + LIVE CODING**

**Teach these concepts with live examples:**

**1. The Boilerplate (explain each line):**
```html
<!DOCTYPE html>        <!-- Tell browser: this is HTML5 -->
<html lang="en">       <!-- Root element, language -->
<head>
  <meta charset="UTF-8">           <!-- Character encoding -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FlowSpace</title>          <!-- Browser tab title -->
</head>
<body>
  <!-- Visible content goes here -->
</body>
</html>
```

**2. Text Elements:**
- `<h1>` to `<h6>` — Headings (only ONE h1 per page for SEO)
- `<p>` — Paragraphs
- `<strong>` — Important text (bold with meaning)
- `<em>` — Emphasized text (italic with meaning)
- `<br>` — Line break (void element, no closing tag)

**3. Lists:**
- `<ul>` + `<li>` — Unordered list (bullets)
- `<ol>` + `<li>` — Ordered list (numbers)
- "Lists are the backbone of navigation menus!"

**4. Links:**
```html
<a href="https://google.com" target="_blank">Visit Google</a>
<a href="#features">Jump to Features</a>
```

**5. Images:**
```html
<img src="logo.png" alt="FlowSpace Logo">
```
- `alt` is NOT optional — accessibility + SEO
- Explain relative vs absolute paths

**Interactive Question:**
> "What's the difference between `<b>` and `<strong>`? They look the same, but one has MEANING."

### 1:20 – 1:30 | ☕ BREAK
- Students stretch, ask questions
- Mentors check on anyone struggling with setup

### 1:30 – 1:50 | Semantic HTML5 🏛️
**Energy: 📖 MEDIUM**

**Why Semantic HTML matters:**
- Show two code blocks: one with all `<div>`, one with semantic tags
- "Which one can you understand without comments?"
- SEO benefits: Google reads semantic tags
- Accessibility: Screen readers understand semantic structure

**Semantic Elements:**
```html
<header>   <!-- Top of page: logo + nav -->
<nav>      <!-- Navigation links -->
<main>     <!-- Main content (only one per page) -->
<section>  <!-- Thematic group of content -->
<article>  <!-- Self-contained content (blog post, card) -->
<aside>    <!-- Sidebar, related content -->
<footer>   <!-- Bottom of page: copyright, links -->
```

**The div vs semantic debate:**
> "div is like a blank cardboard box. section is like a labeled filing cabinet. Both hold things, but one tells you what's inside."

### 1:50 – 2:30 | Live Coding: Build FlowSpace HTML 💻
**Energy: 🔥 HIGH — MOST IMPORTANT BLOCK**

Build the complete FlowSpace structure together. Students code along.

**Order of implementation:**
1. Header with logo text and nav links
2. Hero section with headline, subtitle, and CTA button
3. Features section with 3 feature items
4. Pricing section with 3 pricing cards
5. Testimonials section with 3 quotes
6. FAQ section with details/summary
7. Contact form
8. Footer

**Instructor approach:**
- Build ONE section completely, explain every tag
- Then let students follow for the next section
- Alternate between "watch me" and "now you try"

### 2:30 – 2:50 | Student Practice: Complete the Page 🧑‍💻
**Energy: 🧑‍💻 HIGH**

**Task:** Students complete any sections they haven't finished:
- Ensure all 8 sections exist
- Add real content (not lorem ipsum)
- Add at least 2 images
- Create a complete contact form

**Mentors circulate** to help with:
- Missing closing tags
- Path issues with images
- Form structure questions

### 2:50 – 3:00 | Wrap-Up & Home Tasks 📝
**Energy: 📝 MEDIUM**

**Review:**
- Quick scroll through the complete page structure
- "This looks terrible right now. That's perfect. Tomorrow we make it beautiful."

**Home Tasks Preview:**
- Point students to the `tasks/session-1-tasks.md` file
- Emphasize: "Practice is how you learn. Reading is how you forget."

**Teaser for Session 2:**
- Show a before/after: raw HTML → styled CSS
- "Tomorrow, this skeleton gets its skin."

