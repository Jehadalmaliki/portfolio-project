import { useRef } from "react";
import { useReducedMotion, useScroll, useTransform } from "framer-motion";
import styles from "./styles.module.css";
import EdgeBars from "./EdgeBars";
import Experience from "./Experience";
import Contact from "./Contact";

// How far the bars of light reach in from the top and bottom of the screen
// (1 = they meet and cover it).
const REST = 0.14; // while Experience is read
const OPEN = 0.3; // around Contact, after they have opened again

// Experience and Contact, with one layer of bars of light held on the screen
// over both. The bars come down from the top and up from the bottom:
//   - a little, as Experience arrives, and they stay there while it is read;
//   - all the way, closing over the end of Experience as Contact comes up;
//   - then they open again and Contact appears between them.
// Scrolling back up plays it in reverse.
export default function Outro() {
  const experienceRef = useRef(null);
  const contactRef = useRef(null);
  const still = useReducedMotion();

  // 0 to 1 while the top of Experience crosses the screen, bottom to top.
  const { scrollYProgress: arriving } = useScroll({
    target: experienceRef,
    offset: ["start end", "start start"],
  });
  // 0 to 1 while the top of Contact crosses the screen, bottom to top.
  const { scrollYProgress: change } = useScroll({
    target: contactRef,
    offset: ["start end", "start start"],
  });

  const closing = useTransform(change, [0, 0.5, 0.6, 1], [REST, 1, 1, OPEN]);
  const bars = useTransform([arriving, change, closing], ([a, c, p]) =>
    c > 0 ? p : REST * a
  );
  // Contact's words appear as the bars open.
  const opacity = useTransform(change, [0.6, 0.95], [0, 1]);
  const scale = useTransform(change, [0.6, 0.95], [0.92, 1]);

  return (
    <div className={styles.outro}>
      {!still && <EdgeBars className={styles.edgeSticky} progress={bars} />}
      <div ref={experienceRef}>
        <Experience />
      </div>
      <div ref={contactRef}>
        <Contact reveal={still ? undefined : { opacity, scale }} />
      </div>
    </div>
  );
}
