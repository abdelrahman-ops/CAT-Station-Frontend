# Session 7: Common Mistakes

## 1. "Not a git repository"
Forgot to run `git init` in the project folder.

## 2. Pushing without committing first
Must follow the order: `add` → `commit` → `push`. Skipping commit gives an error.

## 3. GitHub Pages showing 404
- Check that `index.html` is in the root folder (not inside a subfolder)
- Make sure GitHub Pages source is set to the correct branch

## 4. Authentication errors on push
- GitHub removed password auth — need a Personal Access Token
- Or use SSH keys (more complex, save for later)

## 5. AI Dependency Trap
- Copying AI-generated code without reading it
- Not being able to modify or debug AI code
- Fix: "If you can't explain every line, you don't own the code"

## 6. Bad commit messages
```bash
# ❌ Bad
git commit -m "update"
git commit -m "asdasd"
git commit -m "fix"

# ✅ Good
git commit -m "feat: add dark mode toggle"
git commit -m "fix: contact form email validation"
git commit -m "style: update pricing card hover effect"
```

