import styles from "./styles.module.css";

// The marks that float behind the About me text: where each one sits across
// the width (%), its size (rem), how long one rise takes (s), and its delay.
const MARKS = [
  { text: "✓", left: 6, size: 3.2, time: 26, delay: 0 },
  { text: "{ }", left: 22, size: 2.2, time: 34, delay: -12 },
  { text: "</>", left: 38, size: 2.8, time: 30, delay: -5 },
  { text: "✓", left: 55, size: 1.8, time: 22, delay: -16 },
  { text: "( )", left: 70, size: 2.6, time: 36, delay: -22 },
  { text: "✗", left: 84, size: 2, time: 28, delay: -9 },
  { text: "=>", left: 14, size: 1.9, time: 24, delay: -19 },
  { text: "✓", left: 46, size: 4, time: 40, delay: -30 },
  { text: "[ ]", left: 62, size: 2, time: 27, delay: -3 },
  { text: "&&", left: 90, size: 2.4, time: 33, delay: -25 },
  { text: "✓", left: 30, size: 2.4, time: 31, delay: -27 },
  { text: "!=", left: 78, size: 1.7, time: 23, delay: -14 },
];

// Decorative only: a faint grid with code and test symbols drifting slowly
// upward, turning a little as they go. Different from the other sections'
// backgrounds (sliding words, streaming logs) on purpose.
export default function FloatingMarks() {
  return (
    <div className={styles.marks} aria-hidden="true">
      {MARKS.map((mark, i) => (
        <span
          key={i}
          style={{
            left: `${mark.left}%`,
            fontSize: `${mark.size}rem`,
            animationDuration: `${mark.time}s`,
            animationDelay: `${mark.delay}s`,
          }}
        >
          {mark.text}
        </span>
      ))}
    </div>
  );
}
