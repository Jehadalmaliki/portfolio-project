import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import styles from "./styles.module.css";
import { services } from "../../../data/profile";

const STEP = 750; // ms each stage "runs" before it passes

// "What I do", shown as the stages of a CI pipeline. Every time it scrolls
// into view the pipeline runs: each stage spins, turns green, and the line
// to the next stage fills, one after another.
export default function Pipeline() {
  const ref = useRef(null);
  const seen = useInView(ref, { amount: 0.3 });
  const still = useReducedMotion();
  const [passed, setPassed] = useState(0); // how many stages have passed

  useEffect(() => {
    if (!seen) {
      setPassed(0); // reset, so it runs again on the next visit
      return;
    }
    if (still) {
      setPassed(services.length);
      return;
    }
    const timers = services.map((_, i) =>
      setTimeout(() => setPassed(i + 1), 500 + (i + 1) * STEP)
    );
    return () => timers.forEach(clearTimeout);
  }, [seen, still]);

  const complete = passed === services.length;

  return (
    <div ref={ref}>
      <p className={styles.pipelineTitle}>
        <span className={complete ? styles.badgePassed : styles.badgeRunning}>
          {complete ? "passed" : "running"}
        </span>
        skills.pipeline · {passed}/{services.length} stages
      </p>
      <ol className={styles.pipeline}>
        {services.map((s, i) => {
          const isPassed = i < passed;
          const isRunning = seen && i === passed;
          const state = isPassed ? styles.stagePassed : isRunning ? styles.stageRunning : "";
          return (
            <motion.li
              key={s.title}
              className={`${styles.stage} ${state}`}
              whileHover={{ y: -8 }}
            >
              {/* The line that leads into this stage from the one before. */}
              {i > 0 && (
                <span className={styles.link} aria-hidden="true">
                  <motion.span
                    className={styles.linkFill}
                    initial={{ scaleX: 0, scaleY: 0 }}
                    animate={
                      isPassed || isRunning
                        ? { scaleX: 1, scaleY: 1 }
                        : { scaleX: 0, scaleY: 0 }
                    }
                    transition={{ duration: 0.4 }}
                  />
                </span>
              )}
              <p className={styles.stageHead}>
                {isPassed ? (
                  <motion.span
                    className={styles.pass}
                    aria-hidden="true"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 14 }}
                  >
                    ✓
                  </motion.span>
                ) : (
                  <span
                    className={isRunning ? styles.spinner : styles.queued}
                    aria-hidden="true"
                  />
                )}
                <span className={styles.stageName}>{s.stage}</span>
              </p>
              <h3>{s.title}</h3>
              <p className={styles.stageText}>{s.text}</p>
              <ul className={styles.tags}>
                {s.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
