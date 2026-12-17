import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import styles from "./styles.module.css";
import { work } from "../../../data/profile";
import { useTheme } from "../../../theme/theme";
import { useData, useT } from "../../../i18n";

// The pinned zoom needs a wide and tall enough window to fit all the cards.
const ROOMY = "(min-width: 1000px) and (min-height: 700px)";

function useRoomyScreen() {
  const [roomy, setRoomy] = useState(false);
  useEffect(() => {
    const query = window.matchMedia(ROOMY);
    const update = () => setRoomy(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return roomy;
}

// A work card as plain content.
function PlainCard({ item }) {
  const t = useT();
  return (
    <article className={styles.card}>
      <p className={styles.where}>{item.where}</p>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
      <a href={`#case-${item.caseStudy}`}>{t.inspect(item.where)}</a>
    </article>
  );
}

const COUNT = work.length;
const PART = 1 / COUNT; // share of the scroll that belongs to one item
const pad = (n) => String(n).padStart(2, "0");

// One accent colour per item; the box shifts from one to the next.
// These are set in code (not theme.css) because the colour is animated
// from one to the next, which needs real colour values.
const ACCENTS = {
  dark: ["#43ee61", "#3ee6c8", "#56b4e9", "#f0e442", "#e69f00"],
  light: ["#443983", "#31688e", "#1f8a80", "#8a3fb5", "#8a7a00"],
  pink: ["#c2185b", "#7b3fa0", "#31688e", "#1f8a80", "#c2570a"],
};

// How the box itself moves with the scroll. It grows in at the start, and
// at every change of item it pulls back and tilts to one side, then swings
// forward again as the new text arrives.
const BOX_POINTS = [0, 0.04];
const BOX_SCALE = [0.6, 1];
const BOX_TILT = [0, 0];
for (let i = 1; i < COUNT; i++) {
  const start = i * PART;
  BOX_POINTS.push(start - PART * 0.35, start - PART * 0.1, start + PART * 0.15);
  BOX_SCALE.push(1, 0.86, 1);
  BOX_TILT.push(0, i % 2 ? 9 : -9, 0);
}

// The text of one item inside the box. Only one is shown at a time:
//  - it comes in small from the middle and grows to full size,
//  - stays while you read it,
//  - then keeps growing toward you and fades, while the next text comes
//    out from inside it.
function ZoomText({ item, index, progress }) {
  const start = index * PART;
  const enterFrom = index === 0 ? -0.01 : start - PART * 0.35;
  const enterTo = index === 0 ? 0 : start + PART * 0.15;
  const exitFrom = start + PART * 0.65;
  const exitTo = start + PART * 1.15;
  const last = index === COUNT - 1;

  const scale = useTransform(
    progress,
    last ? [enterFrom, enterTo] : [enterFrom, enterTo, exitFrom, exitTo],
    last ? [0.15, 1] : [0.15, 1, 1, 3]
  );
  const opacity = useTransform(
    progress,
    last ? [enterFrom, enterTo] : [enterFrom, enterTo, exitFrom, exitTo],
    last ? [0, 1] : [0, 1, 1, 0]
  );

  return (
    <motion.div className={styles.zoomText} style={{ scale, opacity }}>
      <p className={styles.zoomWhere}>{item.where}</p>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
    </motion.div>
  );
}

// "Selected QA work". On a roomy screen the section pins to the window and
// shows one box; scrolling changes the text inside it, each new text coming
// out from inside the last, while the box changes colour, pulls back and
// tilts with every change. After the last item the page moves on. Elsewhere it is a plain grid of all items.
export default function WorkZoom() {
  const t = useT();
  const { work } = useData();
  const wrap = useRef(null);
  const roomy = useRoomyScreen();
  const still = useReducedMotion();
  const zoom = roomy && !still;
  const [active, setActive] = useState(0); // item currently in the box

  const { scrollYProgress } = useScroll({
    target: wrap,
    offset: ["start start", "end end"],
  });
  const bar = useTransform(scrollYProgress, [0, 1 - PART * 0.85], [0, 1]);
  // The colour reaches each item's accent as that item finishes arriving.
  const theme = useTheme();
  const accent = useTransform(
    scrollYProgress,
    ACCENTS[theme].map((_, i) => (i === 0 ? 0 : i * PART + PART * 0.15)),
    ACCENTS[theme]
  );
  const boxScale = useTransform(scrollYProgress, BOX_POINTS, BOX_SCALE);
  const boxTilt = useTransform(scrollYProgress, BOX_POINTS, BOX_TILT);
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setActive(Math.min(COUNT - 1, Math.max(0, Math.floor((value + PART * 0.1) / PART))));
  });

  if (!zoom) {
    return (
      <section id="work" ref={wrap}>
        <h2 className={styles.heading}>{t.headings.work}</h2>
        <div className={styles.grid}>
          {work.map((item, i) => (
            <PlainCard key={i} item={item} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className={styles.zoomWrap} ref={wrap}>
      {/* Links to "work" land where the first item is fully shown. */}
      <span id="work" className={styles.zoomAnchor} />
      <motion.div className={styles.zoomSticky} style={{ "--accent": accent }}>
        <div className={styles.zoomStage}>
          {/* Heading, counter and text sit together as one centred group. */}
          <h2 className={`${styles.heading} ${styles.zoomHeading}`}>
            {t.headings.work}
          </h2>
          <p className={styles.zoomCount}>
            {pad(active + 1)} / {pad(COUNT)}
          </p>
          {/* Outer piece floats gently all the time; inner piece follows the scroll. */}
          <div className={styles.zoomFloat}>
          <motion.div
            className={styles.zoomFrame}
            style={{ scale: boxScale, rotateY: boxTilt, transformPerspective: 1200 }}
          >
            <div className={styles.zoomClip}>
              {work.map((item, i) => (
                <ZoomText
                  key={i}
                  item={item}
                  index={i}
                  progress={scrollYProgress}
                />
              ))}
            </div>
          </motion.div>
          </div>
          <a className={styles.zoomCaseLink} href={`#case-${work[active].caseStudy}`}>
            {t.inspect(work[active].where)}
          </a>
          {/* Thin line that fills as you move through the items. */}
          <span className={styles.zoomTrack} aria-hidden="true">
            <motion.span className={styles.zoomFill} style={{ scaleX: bar }} />
          </span>
        </div>
      </motion.div>
    </section>
  );
}
