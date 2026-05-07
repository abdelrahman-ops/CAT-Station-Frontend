# Session 1: Mentor Guide

## Your Role as a Mentor
You're not a teacher — you're a guide. Your job is to keep students unstuck, not to lecture.

## Before the Session
- Have VS Code installed and tested on your machine
- Know the FlowSpace HTML structure by heart
- Test Live Server extension — it can be finicky on some setups

## Key Moments to Watch For

### During Setup (0:40-0:50)
**Most common blocker:** Students open a single file instead of a folder in VS Code.
- Fix: File → Open Folder → select the `flowspace/` folder
- Live Server won't work properly without this

**Second blocker:** Live Server doesn't appear in right-click menu.
- Fix: Check Extensions panel → search "Live Server" → Install → Reload VS Code

### During HTML Coding (0:50-2:30)
**Watch for these errors constantly:**
1. Missing closing tags — especially `</section>`, `</div>`, `</ul>`
2. Mismatched tags — `<h1>...</h2>` (opened h1, closed h2)
3. Forgetting `alt` on images
4. Using `<br>` to create spacing (should use CSS later)
5. Nesting errors — `<p><h2>...</h2></p>` is invalid

**How to help:**
- Don't fix their code for them — point at the line and ask "What's missing here?"
- Use VS Code's built-in tag highlighting (click a tag, its pair highlights)
- Show them how to use Format Document (Shift+Alt+F) to spot nesting issues

### During Practice (2:30-2:50)
- Walk around every 2-3 minutes
- Look at screens, don't wait for raised hands (beginners are shy)
- If someone is stuck, sit next to them and guide step by step
- If someone finishes early, challenge them: "Can you add a table section?"

## Analogies That Work
| Concept | Analogy |
|---------|---------|
| HTML structure | "Blueprint of a house — rooms, walls, doors" |
| Tags | "Labels on boxes — tells you what's inside" |
| Attributes | "Adjectives — describe the element (src, alt, href)" |
| Semantic HTML | "Labeled boxes vs blank boxes — both hold stuff, but one tells you what" |
| Nesting | "Russian dolls — elements inside elements" |
| `id` vs `class` | "id = national ID (unique), class = job title (shared)" |

## Red Flags to Escalate to Instructor
- Student can't get VS Code to open at all
- Live Server showing blank page despite correct code
- Student seems completely lost after 20+ minutes
- Student is frustrated or disengaged

## Encouragement Scripts
- "This looks terrible right now? Perfect. Every website starts ugly."
- "You just wrote 50 lines of real code. Most people never do that."
- "That error means you're learning. No error = no progress."

