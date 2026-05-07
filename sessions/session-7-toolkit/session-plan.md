# Session 7: Detailed Session Plan

## Timeline (3 Hours)

### 0:00 – 0:25 | Git Basics — Your Time Machine ⏰
**Why Git?**
- "Without Git, you save files as `final.html`, `final2.html`, `final_REAL.html`"
- Git takes snapshots (commits) of your entire project at any point in time
- You can go back to any snapshot

**The 3 areas:**
1. **Working Directory** — where you write code
2. **Staging Area** — files ready to be saved
3. **Repository** — saved snapshots (commits)

**Commands (live demo, step by step):**
```bash
# Initialize Git in your project
git init

# Check what's changed
git status

# Stage all files
git add .

# Save a snapshot with a message
git commit -m "feat: initial FlowSpace structure"

# View history
git log --oneline
```

**Commit message tips:**
- `feat: add dark mode toggle`
- `fix: contact form validation bug`
- `style: update hero section colors`

### 0:25 – 0:45 | GitHub — Share Your Code ☁️
**Step by step:**
1. Create a GitHub account (if not already)
2. Create a new repository: "flowspace"
3. Connect local project:
```bash
git remote add origin https://github.com/username/flowspace.git
git branch -M main
git push -u origin main
```
4. Refresh GitHub page → code is live!

**Write a README.md:**
```markdown
# FlowSpace 🚀
A modern SaaS landing page built during the CAT Station Frontend Track.

## Tech Stack
- HTML5, CSS3, JavaScript (ES6+)
- Responsive Design (Mobile-First)
- Fetch API for dynamic content

## Live Demo
[View Live](https://username.github.io/flowspace)

## Author
Built by [Your Name] — CAT Station 2025
```

### 0:45 – 1:05 | Deployment — Go Live! 🚀
**Option A: GitHub Pages**
1. Go to repo Settings → Pages
2. Source: Deploy from a branch → main → root
3. Save → wait 1-2 minutes
4. Your site is live at: `https://username.github.io/flowspace`

**Option B: Vercel (alternative)**
1. Go to vercel.com → Sign up with GitHub
2. Import your repository
3. Click Deploy → live in ~30 seconds
4. Get a URL like `flowspace.vercel.app`

**🎉 CELEBRATION MOMENT:** Students open their live URLs on their PHONES and share with each other.

### 1:05 – 1:15 | ☕ BREAK — Share Your Links!

### 1:15 – 1:40 | AI for Developers — Your Copilot, Not Your Replacement 🤖

**The Golden Rule:**
> "AI is your copilot, not your pilot. YOU must understand the code."

**1. Smart Prompting (10 min):**

❌ Bad prompt:
> "Make me a website"

✅ Good prompt:
> "I'm a frontend developer using HTML, CSS, and vanilla JavaScript. Create a responsive pricing card component with 3 tiers using CSS Grid. Use a dark theme with these colors: background #0D1117, cards #161B22, primary #6C63FF. Include hover effects with CSS transitions."

**Prompting formula:**
```
[Your role] + [Technology stack] + [Specific request] + [Design constraints] + [Expected behavior]
```

**2. Debugging with AI (5 min):**
Copy an error from console and ask:
> "I'm getting this error in my JavaScript: `TypeError: Cannot read properties of null (reading 'addEventListener')`. Here's my code: [paste code]. Explain what's wrong and how to fix it."

**3. Learning with AI (5 min):**
> "Explain the difference between == and === in JavaScript. Give me 3 examples where they produce different results. I'm a beginner."

**4. Generating Components (5 min):**
- Ask AI to generate a testimonial slider component
- THEN: read the code line by line, understand it, modify it
- "If you can't explain what the code does, you don't own it."

**5. Avoiding AI Dependency — The 3 Rules:**
1. **Try first.** Spend at least 15 minutes trying before asking AI
2. **Understand after.** Read and understand every line AI generates
3. **Modify it.** Change at least 3 things to make it yours

### 1:40 – 1:55 | Figma for Developers 🎨
**You don't need to design in Figma — you need to READ it:**
- How to extract colors (hex codes)
- How to measure spacing (padding, margin)
- How to identify fonts and sizes
- How to understand component structure
- Figma inspect mode → CSS values

**Quick demo:** Open a Figma file, show how to click elements and see their properties.

### 1:55 – 2:10 | Portfolio & Career Guidance 💼
**Building Your Developer Brand:**
1. **GitHub profile** — Pin your best repos, write good READMEs
2. **Portfolio website** — FlowSpace IS your first portfolio piece
3. **LinkedIn** — Add "Frontend Developer" skills, share your projects
4. **Keep building** — One project per month minimum

**What to Learn Next:**
```
Your Path:
HTML/CSS/JS (✅ done!)
    ↓
React.js or Vue.js (next step)
    ↓
State Management (Redux, Pinia)
    ↓
Backend Basics (Node.js, APIs)
    ↓
Full-Stack Projects
```

**Resources:**
- freeCodeCamp.org (free courses)
- Frontend Mentor (design-to-code challenges)
- JavaScript.info (deep JS reference)
- Kevin Powell YouTube (CSS mastery)
- Traversy Media YouTube (full-stack tutorials)

### 2:10 – 2:40 | Final Project Polish & Practice 🧑‍💻
Students:
1. Make final code improvements
2. Push updates to GitHub
3. Verify deployment works
4. Help each other with any remaining bugs
5. Write a complete README.md

### 2:40 – 3:00 | Celebration & Closing 🎉
- Each student shares their live URL
- Best projects highlighted
- Certificates discussion
- Group photo
- "You are now frontend developers. Keep building. Keep shipping."
- Feedback form shared
- Q&A for career and learning path questions

