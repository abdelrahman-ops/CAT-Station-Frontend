# Session 5: Mentor Guide

## This is the MOST exciting session — keep the energy HIGH
Students will see JS controlling the page for the first time. Celebrate every toggle, every animation.

## Key Watch Points
### DOM Selection (0:10-0:25)
- Students forget the `.` for class and `#` for ID in querySelector
- "It uses the same selectors as CSS — dot for class, hash for ID"

### Events (0:45-1:05)
- Students forget `addEventListener` syntax — keep template visible
- The event object `(e)` or `(event)` parameter confuses — "It's extra info the browser gives you about what happened"

### Dark Mode (1:15-1:55)
- CSS variable overrides are the tricky part — make sure `.dark-theme` class overrides `:root` variables
- localStorage is new — "It's like the browser's notepad. It remembers even after closing the tab."
- Case sensitivity kills here — `"dark-theme"` vs `"Dark-Theme"` will break everything

### Form Validation (1:55-2:15)
- `e.preventDefault()` is critical — without it, the page refreshes and work is lost
- Explain early return pattern: "If invalid, stop here. Don't continue."

## Analogies
| Concept | Analogy |
|---------|---------|
| DOM | "The browser's internal map of your HTML — JS uses it to find and change things" |
| querySelector | "A search bar for HTML elements" |
| addEventListener | "Setting up a security camera — watches for specific actions" |
| classList.toggle | "A light switch — on/off, on/off" |
| localStorage | "Browser's sticky notes — survives page refresh" |
| preventDefault | "Catching a ball before it falls — stopping the default action" |

