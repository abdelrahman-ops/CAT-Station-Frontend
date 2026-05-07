# 🐛 Common Student Issues Database

## Session 1: HTML
| Issue | Cause | Fix |
|-------|-------|-----|
| Live Server not working | Opened file, not folder | File → Open Folder |
| Page is blank | Missing content in `<body>` | Check body tag has content |
| Image not showing | Wrong file path | Check relative path, file extension |
| Form looks weird | Missing structure | Ensure label+input pairs |

## Session 2: CSS
| Issue | Cause | Fix |
|-------|-------|-----|
| CSS not loading | Wrong link path or filename | Check `<link>` href matches file |
| Unexpected spacing | Browser defaults | Add CSS reset: `* { margin: 0; padding: 0; }` |
| Flex not working | `display:flex` on child, not parent | Move to parent container |
| Colors wrong | Missing `#` in hex | Add hash: `#6C63FF` |

## Session 3: Responsive
| Issue | Cause | Fix |
|-------|-------|-----|
| Media queries not working | Missing viewport meta tag | Add `<meta name="viewport" ...>` |
| Content overflows on mobile | Fixed widths | Use `max-width: 100%` and `%`/`fr` units |
| Grid breaks on resize | Hardcoded columns | Use `repeat()` with `1fr` in media queries |

## Session 4: JavaScript
| Issue | Cause | Fix |
|-------|-------|-----|
| "is not defined" error | Typo in variable name | Check spelling and case |
| Function returns undefined | Missing `return` | Add return statement |
| Unexpected string output | String concatenation | Check for unintended `+` with strings |

## Session 5: DOM
| Issue | Cause | Fix |
|-------|-------|-----|
| "Cannot read properties of null" | Element doesn't exist or wrong selector | Check selector, ensure script at end of body |
| classList.toggle not working | Wrong class name (case sensitive) | Match CSS class exactly |
| Form refreshes page | Missing `preventDefault()` | Add `e.preventDefault()` in submit handler |

## Session 6: API
| Issue | Cause | Fix |
|-------|-------|-----|
| Promise instead of data | Forgot `await` | Add `await` before fetch and `.json()` |
| CORS error | API doesn't allow browser requests | Use CORS-friendly APIs (JSONPlaceholder) |
| Empty data renders | API returns empty array | Add empty state check |

## Session 7: Git
| Issue | Cause | Fix |
|-------|-------|-----|
| "not a git repository" | Forgot `git init` | Run `git init` in project folder |
| Auth error on push | Password auth deprecated | Use Personal Access Token |
| GitHub Pages 404 | index.html not in root | Move to repo root folder |

