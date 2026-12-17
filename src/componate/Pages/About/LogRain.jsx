import styles from "./styles.module.css";

// Lines of test output that run behind the Experience box.
const LINES = [
  "✓ login.spec.ts",
  "✓ checkout › pays with card",
  "PASS  api/orders  200",
  "expect(status).toBe(200)",
  "retry #1 … passed",
  "$ k6 run load.js",
  "p95 < 400ms ✓",
  "karate: 42 scenarios",
  "promptfoo eval · 0 failed",
  "$ git push origin qa",
  "build #1234 green",
  "assert.equal(bugs, 0)",
  "✗ flaky → fixed",
  "coverage 92%",
];
const COLUMNS = 9;

// Decorative only: columns of small terminal text that scroll up and down
// at different speeds, like test logs streaming past. (The "What I do"
// background is big outlined words moving sideways; this one is different
// on purpose.) Each column is written twice so the loop is seamless.
// `className` adds to the look, e.g. where the columns fade out.
export default function LogRain({ className = "" }) {
  return (
    <div className={`${styles.rain} ${className}`} aria-hidden="true" dir="ltr">
      {Array.from({ length: COLUMNS }, (_, c) => {
        // Start each column at a different line so they don't match.
        const lines = [...LINES.slice(c * 3 % LINES.length), ...LINES.slice(0, c * 3 % LINES.length)];
        return (
          <div
            key={c}
            className={styles.rainColumn}
            style={{
              animationDuration: `${38 + ((c * 7) % 5) * 9}s`,
              animationDirection: c % 2 ? "reverse" : "normal",
            }}
          >
            {[...lines, ...lines].map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </div>
        );
      })}
    </div>
  );
}
