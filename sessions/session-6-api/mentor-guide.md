# Session 6: Mentor Guide
## Key Watch Points
- **Async is confusing** — "Code doesn't wait for fetch. It keeps running. await makes it wait."
- Students forget `await` → get a Promise object instead of data
- Students forget `response.json()` → get a Response object, not the data
- `.then()` chains are hard to follow — show async/await as the preferred pattern
- **Error handling:** Students skip try/catch → their apps crash silently

## Analogies
| Concept | Analogy |
|---------|---------|
| API | "A waiter at a restaurant — you give your order, they bring food from the kitchen" |
| Fetch | "Placing an order — you wait for delivery" |
| Promise | "A delivery receipt — it will either be fulfilled or rejected" |
| async/await | "Telling the code: WAIT here until the food arrives before moving on" |
| JSON | "A standardized order form that both sides understand" |
| try/catch | "A safety net under a trapeze artist" |

