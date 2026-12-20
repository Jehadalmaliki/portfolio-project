import styles from "./styles.module.css";

// QA words that drift behind the "What I do" section, one list per row.
const ROWS = [
  ["regression", "smoke test", "edge case", "assert", "coverage", "flaky test"],
  ["end-to-end", "API contract", "load test", "pass", "fail", "retest"],
  ["bug report", "CI/CD", "release gate", "test plan", "severity", "root cause"],
  ["automation", "exploratory", "mock", "fixture", "expected vs actual", "ship it"],
];

// Decorative only: faint outlined words sliding sideways, every other row
// in the opposite direction. Each row is written twice so the loop is seamless.
// `reverse` flips every row, so two sections can move against each other.
export default function QaWords({ reverse = false }) {
  return (
    <div className={styles.words} aria-hidden="true" dir="ltr">
      {ROWS.map((row, r) => (
        <div
          key={r}
          className={styles.wordsRow}
          style={{
            animationDuration: `${70 + r * 12}s`,
            animationDirection: (r % 2 === 1) !== reverse ? "reverse" : "normal",
          }}
        >
          {[...row, ...row].map((word, i) => (
            <span key={i}>{word}</span>
          ))}
        </div>
      ))}
    </div>
  );
}
