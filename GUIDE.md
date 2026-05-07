# 🗺️ CAT Station Frontend Track — How to Use This Repo

> **This guide explains the 99-file system and how to navigate it as an instructor, mentor, or contributor.**

---

## The Big Picture — 5 Layers

```
🏢 LAYER 5: Resources & Evaluation (student-facing supplements)
🏢 LAYER 4: Project Stages (working code students can reference)
🏢 LAYER 3: Mentor Notes (for teaching assistants)
🏢 LAYER 2: Sessions (THE CORE — 7 folders, 8-9 files each)
🏢 LAYER 1: Roadmap (the blueprint — read this FIRST)
🏗️ FOUNDATION: README.md (entry point)
```

---

## Layer 1: Roadmap (4 files) — Read ONCE Before the Bootcamp

| File | What It Is | When to Use |
|------|-----------|-------------|
| `roadmap/master-roadmap.md` | Full 7-session timeline — topics, durations, milestones | Before bootcamp starts |
| `roadmap/project-evolution.md` | How FlowSpace grows from HTML skeleton → deployed site | To understand the project story arc |
| `roadmap/learning-outcomes.md` | What students should know after each session | To verify session goals were met |
| `roadmap/delivery-strategy.md` | How to pace sessions, engage students, handle breaks | Brief instructors on teaching style |

---

## Layer 2: Sessions (58 files) — THE CORE

Each session folder has **8-9 files**:

| # | File | Purpose | Who Uses It | When |
|---|------|---------|-------------|------|
| 1 | `objectives.md` | WHY this session matters + learning outcomes | Instructor | Before session |
| 2 | `session-plan.md` | Minute-by-minute 3-hour timeline | Instructor | DURING session (your clock) |
| 3 | `teaching-script.md` | Full instructor script — what to SAY *(Sessions 4-5 only)* | Instructor | DURING session (your voice) |
| 4 | `exercises.md` | In-session activities students do during practice | Students + Mentors | During practice blocks |
| 5 | `tasks.md` | HOME tasks (🟢 Easy, 🟡 Medium, 🔴 Challenge) | Students | After session (homework) |
| 6 | `code-snippets.md` | All code examples in one place | Instructor + Students | During session for reference |
| 7 | `mentor-guide.md` | What mentors should watch for, analogies, how to help | Teaching Assistants | Before & during session |
| 8 | `slides-outline.md` | Slide-by-slide content outline | Slide maker | Before session |
| 9 | `common-mistakes.md` | Beginner errors with ❌ wrong vs ✅ correct examples | Mentors + Students | During & after session |

### How the Files Work Together

```
BEFORE SESSION:
  1. Read objectives.md        → Know your goals
  2. Read session-plan.md      → Know the timeline
  3. Read teaching-script.md   → (Sessions 4-5) Your spoken content
  4. Test code-snippets.md     → Run every example on your machine
  5. Brief mentors with mentor-guide.md

DURING SESSION:
  6. Follow session-plan.md    → Your clock & structure
  7. Use teaching-script.md    → What to actually say
  8. Use code-snippets.md      → Copy-paste code examples
  9. Students do exercises.md  → Practice activities
  10. Mentors use common-mistakes.md

AFTER SESSION:
  11. Share tasks.md           → Homework
```

### The 7 Sessions

| Folder | Topic | Files |
|--------|-------|-------|
| `session-1-html/` | HTML5 structure, semantics, forms | 8 |
| `session-2-css/` | CSS, Box Model, Flexbox, colors | 8 |
| `session-3-responsive/` | Grid, media queries, mobile-first | 8 |
| `session-4-js/` | Variables, arrays, functions, objects | **9** (+ teaching script) |
| `session-5-dom/` | DOM, events, storage, OOP, modules | **9** (+ teaching script) |
| `session-6-api/` | Fetch API, async/await, dynamic content | 8 |
| `session-7-toolkit/` | Git, deployment, AI, Figma, career | 8 |

---

## Layer 3: Mentor Notes (3 files) — For Teaching Assistants

| File | What It Is |
|------|-----------|
| `mentor-notes/general-guidelines.md` | The mentor rulebook — 3-step help protocol, handling skill levels |
| `mentor-notes/common-student-issues.md` | Issue database by session — "student sees X, fix is Y" |
| `mentor-notes/evaluation-rubric.md` | Grading criteria for the final FlowSpace project |

---

## Layer 4: Project Stages (15 files) — Working Code Snapshots

Complete, runnable FlowSpace code at each evolution step:

| Folder | Contains | What It Shows |
|--------|----------|--------------|
| `stage-1-html/` | `index.html` | Raw HTML structure |
| `stage-2-css/` | `index.html` + `style.css` | Fully styled dark theme |
| `stage-3-responsive/` | `index.html` + `style.css` | + Media queries + hamburger |
| `stage-4-js/` | `index.html` + `style.css` + `script.js` | + JS data layer (console) |
| `stage-5-interactive/` | `index.html` + `style.css` + `script.js` | + Dark mode, nav, forms, animations |
| `stage-6-final/` | `index.html` + `style.css` + `script.js` | + API fetch, skeleton loaders |

> **Catch-up tool**: If a student misses a session, they grab the matching stage code and start fresh.

---

## Layer 5: Resources & Evaluation (19 files)

### Cheatsheets (4 files)
- `resources/cheatsheets/html-cheatsheet.md`
- `resources/cheatsheets/css-cheatsheet.md`
- `resources/cheatsheets/js-cheatsheet.md`
- `resources/cheatsheets/git-cheatsheet.md`

### Guides (3 files)
- `resources/recommended-tools.md` — VS Code extensions, online tools
- `resources/ai-usage-guidelines.md` — Responsible AI usage (3 Rules)
- `resources/career-guidance.md` — Learning path, portfolio tips

### Evaluation (3 files)
- `evaluation/evaluation-system.md` — Grading breakdown
- `evaluation/mini-quizzes.md` — Recap quizzes per session
- `evaluation/grading-rubric.md` — Final project rubric

### Tasks (7 files)
- `tasks/session-1-tasks.md` through `session-7-tasks.md` — Consolidated homework

### Figma (1 file)
- `figma/figma-guide.md` — How to read Figma designs as a developer

---

## Complete Bootcamp Workflow

### Before the Bootcamp
1. Read `README.md` → `roadmap/master-roadmap.md` → `roadmap/delivery-strategy.md`
2. Open each `project-stages/stage-X/` in browser → verify code works
3. Brief all mentors with `mentor-notes/general-guidelines.md`

### Before Each Session
1. `objectives.md` → `session-plan.md` → `teaching-script.md` → `code-snippets.md`
2. Brief mentors with `mentor-guide.md`

### During Each Session
1. `session-plan.md` = your clock | `teaching-script.md` = your voice
2. Students practice with `exercises.md` | Mentors reference `common-mistakes.md`

### After Each Session
1. Share `tasks.md` | Note issues in `common-student-issues.md`

### End of Bootcamp
1. Grade with `evaluation/evaluation-system.md` + `evaluation/grading-rubric.md`
2. Share `resources/career-guidance.md` for next steps

---

## File Count Summary

| Category | Count |
|----------|-------|
| Root (README + GUIDE) | 2 |
| Roadmap | 4 |
| Sessions (7 × 8 + 2 teaching scripts) | 58 |
| Project Stages | 15 |
| Tasks | 7 |
| Mentor Notes | 3 |
| Resources | 7 |
| Evaluation | 3 |
| Figma | 1 |
| **TOTAL** | **100** |
