import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import styles from "./styles.module.css";
import { useT } from "../../../../i18n";

// Each bug is "fixed" with one of my tools when it is caught.
const SKILLS = ["Playwright", "Karate", "k6", "Postman", "Promptfoo"];
const SPEED = 70; // pixels per second
const RESET_AFTER = 7000; // ms after the last catch before new bugs appear

// A random spot inside the pane, in percent, kept away from the edges.
const randomSpot = () => ({
  x: 6 + Math.random() * 82,
  y: 16 + Math.random() * 72,
});

// One bug that wanders around the pane until it is clicked.
function Bug({ skill, layer, onCatch }) {
  const t = useT().bugs;
  const spot = useRef(randomSpot());
  const [move, setMove] = useState({ ...spot.current, angle: 0, time: 0 });
  const [caught, setCaught] = useState(false);

  // Keep picking a new spot and walk to it, head first.
  useEffect(() => {
    if (caught) return;
    let timer;
    const walk = () => {
      const from = spot.current;
      const to = randomSpot();
      const width = layer.current ? layer.current.clientWidth : 700;
      const height = layer.current ? layer.current.clientHeight : 800;
      const dx = ((to.x - from.x) * width) / 100;
      const dy = ((to.y - from.y) * height) / 100;
      const time = Math.hypot(dx, dy) / SPEED;
      spot.current = to;
      // The drawing points up, so add 90° to face the direction of travel.
      setMove({ ...to, angle: (Math.atan2(dy, dx) * 180) / Math.PI + 90, time });
      timer = setTimeout(walk, (time + 0.3 + Math.random() * 1.2) * 1000);
    };
    timer = setTimeout(walk, Math.random() * 1200);
    return () => clearTimeout(timer);
  }, [caught, layer]);

  const squash = () => {
    if (caught) return;
    setCaught(true);
    onCatch();
  };

  return (
    <motion.div
      className={styles.spot}
      initial={{ left: `${move.x}%`, top: `${move.y}%`, opacity: 0 }}
      animate={{ left: `${move.x}%`, top: `${move.y}%`, opacity: 1 }}
      transition={{ duration: caught ? 0 : move.time, ease: "linear", opacity: { duration: 0.5 } }}
    >
      {caught ? (
        // The catch: a splat, and the fix floating up.
        <>
          <motion.span
            className={styles.splat}
            initial={{ scale: 0.3, opacity: 1 }}
            animate={{ scale: 2.4, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          <motion.span
            className={styles.fixed}
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: -46, opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2.2, ease: "easeOut" }}
          >
            {t.caughtWith(skill)}
          </motion.span>
        </>
      ) : (
        <motion.button
          type="button"
          className={styles.bug}
          tabIndex={-1}
          onClick={squash}
          animate={{ rotate: move.angle }}
          transition={{ duration: 0.3 }}
          whileHover={{ scale: 1.3 }}
        >
          <svg viewBox="0 0 32 32" width="28" height="28">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 7 9 3M20 7l3-4M9 14H4M9 19H3M10 24l-4 3M23 14h5M23 19h6M22 24l4 3" />
            </g>
            <circle cx="16" cy="8.5" r="4" fill="currentColor" />
            <ellipse cx="16" cy="19" rx="7.5" ry="9" fill="currentColor" />
            <path d="M16 11v17M9.5 16h13M9.5 22h13" stroke="var(--c-bg)" strokeWidth="1.5" fill="none" />
          </svg>
        </motion.button>
      )}
    </motion.div>
  );
}

// A small game on the intro: bugs crawl around, and clicking one
// catches it and shows which tool fixed it. When all are caught, the
// build is "ready to ship", and a new batch appears a little later.
export default function BugHunt() {
  const t = useT().bugs;
  const layer = useRef(null);
  const still = useReducedMotion();
  const [round, setRound] = useState(0);
  const [caught, setCaught] = useState(0);
  const allCaught = caught === SKILLS.length;

  useEffect(() => {
    if (!allCaught) return;
    const timer = setTimeout(() => {
      setCaught(0);
      setRound((r) => r + 1);
    }, RESET_AFTER);
    return () => clearTimeout(timer);
  }, [allCaught]);

  if (still) return null; // no crawling for people who asked for less motion

  return (
    <div className={styles.layer} ref={layer} aria-hidden="true">
      {SKILLS.map((skill) => (
        <Bug
          key={`${round}-${skill}`}
          skill={skill}
          layer={layer}
          onCatch={() => setCaught((n) => n + 1)}
        />
      ))}
      <p className={`${styles.score} ${allCaught ? styles.clear : ""}`}>
        <AnimatePresence mode="wait">
          <motion.span
            key={allCaught ? "clear" : "count"}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {allCaught
              ? t.all
              : caught === 0
              ? t.start
              : t.count(caught, SKILLS.length)}
          </motion.span>
        </AnimatePresence>
      </p>
    </div>
  );
}
