import { useRef } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import styles from "./styles.module.css";
import LogRain from "./LogRain";
import { career } from "../../../data/profile";

// Where each lane's line runs in the graph column (0–60 wide), and its colour.
const LANES = {
  qa: { x: 42, color: "#43ee61" },
  dev: { x: 18, color: "#5ab8ff" },
};
const COUNT = career.length;


// One commit with its piece of the graph. `progress` is the scroll through
// the whole list (0–1); this row uses its own slice of it:
//   0   the line enters the row from the top
//   0.5 the line reaches the dot, and the job fades in next to it
//   1   the line leaves at the bottom and carries on into the next row
// The line is drawn in an SVG stretched to the row's height, and is revealed
// from the top by a clip, so it grows smoothly with the scroll. A glowing
// point of light rides on the tip of the line while it is growing.
//
// shape: "start" = newest commit of a lane (line only goes down),
//        "end" = oldest (line stops at the dot),
//        "branch" = first QA job, which curves down into the dev lane.
function Commit({ commit, index, progress }) {
  const { x, color } = LANES[commit.lane];
  const { shape } = commit;
  const t = useTransform(progress, [index / COUNT, (index + 1) / COUNT], [0, 1]);

  const clipPath = useTransform(t, (v) => `inset(0 0 ${(1 - v) * 100}% 0)`);
  const dot = useTransform(t, [0.42, 0.55], [0, 1]);
  const bodyOpacity = useTransform(t, [0.4, 0.65], [0, 1]);
  const bodyX = useTransform(t, [0.4, 0.65], [-30, 0]);

  // The light on the tip of the line.
  const lineEnd = shape === "end" ? 0.5 : 1;
  const tipTop = useTransform(t, (v) => `${Math.min(v, lineEnd) * 100}%`);
  const tipLeft = useTransform(t, (v) => {
    if (shape !== "branch" || v <= 0.5) return `${(x / 60) * 100}%`;
    const k = (v - 0.5) / 0.5; // 0–1 along the curve into the dev lane
    const eased = k * k * (3 - 2 * k);
    return `${((x + (LANES.dev.x - x) * eased) / 60) * 100}%`;
  });
  const tipOpacity = useTransform(t, (v) => {
    const from = shape === "start" ? 0.5 : 0;
    return v > from && v < lineEnd ? 1 : 0;
  });

  const lineFrom = shape === "start" ? 50 : 0;
  const lineTo = shape === "end" || shape === "branch" ? 50 : 100;

  return (
    <li className={styles.commit}>
      <span className={styles.graph} aria-hidden="true" style={{ color }}>
        <motion.svg
          viewBox="0 0 60 100"
          preserveAspectRatio="none"
          style={{ clipPath }}
        >
          <line x1={x} y1={lineFrom} x2={x} y2={lineTo} stroke="currentColor" />
          {shape === "branch" && (
            <path
              d={`M ${x} 50 C ${x} 85, ${LANES.dev.x} 65, ${LANES.dev.x} 100`}
              stroke="currentColor"
              fill="none"
            />
          )}
        </motion.svg>
        <motion.span
          className={styles.tip}
          style={{ top: tipTop, left: tipLeft, opacity: tipOpacity }}
        />
        <motion.span
          className={styles.node}
          style={{ left: `${(x / 60) * 100}%`, scale: dot }}
        />
      </span>
      <motion.div
        className={styles.commitBody}
        style={{ opacity: bodyOpacity, x: bodyX }}
      >
        <p className={styles.commitMeta}>
          <span className={styles.hash}>{commit.hash}</span>
          {commit.refs.map((ref) => (
            <span
              key={ref}
              className={ref.startsWith("HEAD") ? styles.refHead : styles.ref}
            >
              {ref}
            </span>
          ))}
          <span className={styles.commitDate}>{commit.dates}</span>
        </p>
        <h3>
          {commit.role} <span>@ {commit.company}</span>
        </h3>
        <p className={styles.commitText}>{commit.text}</p>
      </motion.div>
    </li>
  );
}

// Experience, shown as a git history: every job is a commit, newest first.
// The blue lane is my developer path; the green lane is QA, which branches
// off it at my first QA role. The graph line grows with the scroll, from
// one commit to the next, and each job appears as the line reaches it.
// `onComplete` is called once the line has reached the last job.
export default function Experience({ onComplete }) {
  const listRef = useRef(null);
  // 0 when the top of the list is 70% of the way down the screen,
  // 1 when the bottom of the list reaches the bottom of the screen.
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end end"],
  });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (progress >= 0.999 && onComplete) onComplete();
  });

  return (
    <section id="experience" className={styles.rainSection}>
      <LogRain />
      <h2 className={styles.heading}>Experience</h2>
      <div className={styles.gitWindow}>
        <p className={styles.gitCommand}>
          <span>$ git log --graph career</span>
          <span className={styles.gitLegend}>
            <i style={{ background: LANES.qa.color }} /> qa
            <i style={{ background: LANES.dev.color }} /> dev
          </span>
        </p>
        <ol className={styles.commits} ref={listRef}>
          {career.map((commit, i) => (
            <Commit
              key={commit.hash}
              commit={commit}
              index={i}
              progress={scrollYProgress}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
