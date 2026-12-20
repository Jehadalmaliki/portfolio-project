import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import styles from "./styles.module.css";

const TAIL = 8; // number of glowing pieces in the tail
const follow = { stiffness: 260, damping: 26 };

// Each piece of the tail chases the piece in front of it, so together
// they stretch out behind the bug while it moves and gather under it
// again when it stops.
function useTail(x, y) {
  const pieces = [];
  let leadX = x;
  let leadY = y;
  for (let i = 0; i < TAIL; i++) {
    // The number of pieces never changes, so the hook order is stable.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    leadX = useSpring(leadX, follow);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    leadY = useSpring(leadY, follow);
    pieces.push({ x: leadX, y: leadY });
  }
  return pieces;
}

// The mouse pointer: a glowing bug with a blurred tail of light.
// The tail shows only while the mouse moves; the bug wiggles and pulses,
// and grows over a link or button.
export default function CursorGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const bugX = useSpring(x, { stiffness: 500, damping: 35 });
  const bugY = useSpring(y, { stiffness: 500, damping: 35 });
  const tail = useTail(bugX, bugY);
  const [overLink, setOverLink] = useState(false);
  const [moving, setMoving] = useState(false);
  const stopTimer = useRef(null);

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setOverLink(Boolean(e.target.closest && e.target.closest("a, button")));
      setMoving(true);
      clearTimeout(stopTimer.current);
      stopTimer.current = setTimeout(() => setMoving(false), 300);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      clearTimeout(stopTimer.current);
    };
  }, [x, y]);

  return (
    <div className={styles.layer} aria-hidden="true">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: moving ? 1 : 0 }}
        transition={{ duration: moving ? 0.1 : 0.5 }}
      >
        {tail.map((piece, i) => {
          const size = 26 - i * 2.5; // pieces get smaller toward the end
          return (
            <motion.div
              key={i}
              className={styles.tail}
              style={{
                x: piece.x,
                y: piece.y,
                width: size,
                height: size,
                marginLeft: -size / 2,
                marginTop: 12 - size / 2, // centred on the bug's body
                opacity: 0.55 - i * 0.06,
              }}
            />
          );
        })}
      </motion.div>
      <motion.div className={styles.bugWrap} style={{ x: bugX, y: bugY }}>
        <motion.div
          className={styles.bug}
          animate={{ scale: overLink ? 1.5 : 1 }}
          transition={{ duration: 0.2 }}
        >
          <svg viewBox="0 0 32 32" width="30" height="30">
            <g fill="none" stroke="var(--c-accent)" strokeWidth="2" strokeLinecap="round">
              <path d="M12 7 9 3M20 7l3-4M9 14H4M9 19H3M10 24l-4 3M23 14h5M23 19h6M22 24l4 3" />
            </g>
            <circle cx="16" cy="8.5" r="4" fill="var(--c-accent)" />
            <ellipse cx="16" cy="19" rx="7.5" ry="9" fill="var(--c-accent)" />
            <path d="M16 11v17M9.5 16h13M9.5 22h13" stroke="var(--c-bg)" strokeWidth="1.5" fill="none" />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
