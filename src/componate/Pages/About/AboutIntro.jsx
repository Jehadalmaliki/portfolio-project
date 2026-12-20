import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import styles from "./styles.module.css";
import FloatingMarks from "./FloatingMarks";
import { stats } from "../../../data/profile";
import { useData, useT } from "../../../i18n";

const COMMAND = "npx playwright test career";
const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};
const rise = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
// The two halves come in from the outside edges toward the middle line.
const fromLeft = {
  hidden: { opacity: 0, x: -160 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.14, delayChildren: 0.3 },
  },
};
const fromRight = {
  hidden: { opacity: 0, x: 160 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
};
const pop = {
  hidden: { opacity: 0, scale: 0.5 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 400, damping: 15 },
  },
};

// Shows `text` as random symbols that resolve into the real letters,
// left to right, like a message being decoded.
function Decode({ text, start }) {
  const still = useReducedMotion();
  const [shown, setShown] = useState("");

  useEffect(() => {
    if (!start) {
      setShown("");
      return;
    }
    if (still) {
      setShown(text);
      return;
    }
    let frame = 0;
    const timer = setInterval(() => {
      frame += 1;
      const solved = Math.floor(frame / 4); // one more real letter every 4 frames
      setShown(
        text
          .split("")
          .map((letter, i) => {
            if (letter === " " || i < solved) return letter;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );
      if (solved >= text.length) clearInterval(timer);
    }, 40);
    return () => clearInterval(timer);
  }, [start, still, text]);

  return <span aria-label={text}>{shown || " "}</span>;
}

// Counts from 0 up to the number in a value such as "90%" or "1st".
function CountUp({ value }) {
  const still = useReducedMotion();
  const target = parseInt(value, 10);
  const suffix = value.replace(/^\d+/, "");
  const [n, setN] = useState(still ? target : 0);

  useEffect(() => {
    if (still) return;
    const controls = animate(0, target, {
      duration: 0.9,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [still, target]);

  return (
    <>
      {n}
      {suffix}
    </>
  );
}

// Holding the section on screen needs a window big enough to show it whole.
const ROOMY = "(min-width: 900px) and (min-height: 650px)";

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

// The top of the About part: text on the left, numbers on the right.
// Every time it scrolls into view it plays: the two halves slide in from
// the sides toward the middle, the green lines draw themselves, the heading
// decodes, and the numbers "run" as a test suite: the command is typed,
// then each test spins and passes in turn.
//
// On a roomy screen the tests are tied to the scroll: the section stays on
// screen, and each test passes only as the visitor scrolls further, so every
// line gets read before the page moves on. On small screens, or with reduced
// motion, the tests pass by themselves on a timer.
export default function AboutIntro({ embedded }) {
  const t = useT();
  const { stats } = useData();
  const ref = useRef(null);
  const seen = useInView(ref, { amount: 0.35 }); // true each time it is on screen
  const still = useReducedMotion();
  const [typed, setTyped] = useState(0); // letters of the command typed so far
  const [timedPassed, setTimedPassed] = useState(0); // tests passed, by timer
  const [scrollPassed, setScrollPassed] = useState(0); // tests passed, by scroll
  const hold = useRoomyScreen() && !still; // keep it on screen and use the scroll

  // 0 when the section reaches the top of the screen and is held there,
  // 1 when the held distance is used up.
  const wrap = useRef(null);
  const { scrollYProgress } = useScroll({
    target: wrap,
    offset: ["start start", "end end"],
  });
  // The bottom line fills with the scroll and is full when the last test passes.
  const bottomLine = useTransform(
    scrollYProgress,
    [0, stats.length / (stats.length + 0.6)],
    [0, 1]
  );
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    // The tests pass at even steps; the last one a little before the end,
    // so the finished result is on screen for a moment.
    setScrollPassed(Math.min(stats.length, Math.floor(progress * (stats.length + 0.6))));
  });

  useEffect(() => {
    if (!seen) {
      // Left the section: reset, so it plays again on the next visit.
      setTyped(0);
      setTimedPassed(0);
      return;
    }
    if (still) {
      setTyped(COMMAND.length);
      setTimedPassed(stats.length);
      return;
    }
    const timers = [];
    for (let i = 1; i <= COMMAND.length; i++) {
      timers.push(setTimeout(() => setTyped(i), 600 + i * 45));
    }
    if (hold) return () => timers.forEach(clearTimeout); // the scroll runs the tests
    const runStart = 600 + COMMAND.length * 45 + 300;
    stats.forEach((_, i) => {
      timers.push(setTimeout(() => setTimedPassed(i + 1), runStart + (i + 1) * 850));
    });
    return () => timers.forEach(clearTimeout);
  }, [seen, still, hold]);

  const commandTyped = typed === COMMAND.length;
  const passed = !hold ? timedPassed : commandTyped ? scrollPassed : 0;
  const running = commandTyped && passed < stats.length;
  const complete = passed === stats.length;
  const drawn = seen ? 1 : 0;
  const Heading = embedded ? "h2" : "h1";

  return (
    // When held, this outer piece is tall: its extra height is the scroll
    // distance during which the section stays on screen.
    <div ref={wrap} className={hold ? styles.introHold : undefined}>
    <motion.section
      ref={ref}
      className={`${styles.hero} aboutSplit ${hold ? styles.introSticky : ""}`}
      variants={stagger}
      initial="hidden"
      animate={seen ? "show" : "hidden"}
    >
      {/* The green lines draw themselves: top, then middle. The bottom one
          follows, or grows with the scroll when the section is held. */}
      <motion.span
        className={styles.lineTop}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: drawn }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      <motion.span
        className={styles.lineMiddle}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: drawn }}
        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
      />
      {hold ? (
        // Held: the bottom line grows as you scroll through the tests.
        <motion.span className={styles.lineBottom} style={{ scaleX: bottomLine }} />
      ) : (
        <motion.span
          className={styles.lineBottom}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: drawn }}
          transition={{ duration: 0.8, delay: 1.1, ease: "easeOut" }}
        />
      )}

      <motion.div className={styles.heroText} variants={fromLeft}>
        <FloatingMarks />
        <motion.p className={styles.kicker} variants={rise}>
          {t.hero.kicker}
        </motion.p>
        <Heading className={styles.headline}>
          <Decode
            text={embedded ? t.about.heading : t.about.headline}
            start={seen}
          />
        </Heading>
        {/* Career path: where I am now and where I came from. */}
        <motion.ul className={styles.path} variants={stagger}>
          <motion.li variants={pop}>
            <span>{t.about.now}</span> {t.about.path[0]}
          </motion.li>
          <motion.li variants={pop}>
            <span>{t.about.ex}</span> {t.about.path[1]}
          </motion.li>
          <motion.li variants={pop}>
            <span>{t.about.ex}</span> {t.about.path[2]}
          </motion.li>
        </motion.ul>
        <motion.p className={styles.lead} variants={rise}>
          {t.about.lead1}
        </motion.p>
        <motion.p className={styles.lead} variants={rise}>
          {t.about.lead2}
        </motion.p>
      </motion.div>

      {/* The numbers, shown as a test run that passes one test at a time. */}
      <motion.div className={styles.heroNumbers} variants={fromRight}>
        <div className={`${styles.report} ${complete ? styles.complete : ""}`}>
          <p className={styles.reportTitle} dir="ltr">
            <span className={styles.dots} aria-hidden="true" />
            career.spec.js
          </p>
          <p className={styles.command} dir="ltr">
            $ {COMMAND.slice(0, typed)}
            {!complete && <span className={styles.caret} aria-hidden="true" />}
          </p>
          <ol className={styles.results}>
            {stats.map((s, i) => {
              const isPassed = i < passed;
              const isRunning = running && i === passed;
              return (
                <li key={i} className={isPassed ? "" : styles.waiting}>
                  {isPassed ? (
                    <motion.span
                      className={styles.pass}
                      aria-hidden="true"
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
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
                  <strong>{isPassed ? <CountUp value={s.value} /> : "··"}</strong>
                  <span className={styles.label}>
                    {isRunning ? t.about.running : s.label}
                  </span>
                  <span className={styles.track} aria-hidden="true">
                    <motion.span
                      className={styles.fill}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: isPassed ? 1 : isRunning ? 0.4 : 0 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </span>
                </li>
              );
            })}
          </ol>
          <p className={styles.summary}>
            {complete ? (
              <>
                <strong>{t.about.passed(stats.length)}</strong> · {t.about.failed}
              </>
            ) : (
              <>
                {t.about.progress(passed, stats.length)}
                {hold && commandTyped && (
                  <span className={styles.scrollHint}>{t.about.scrollHint}</span>
                )}
              </>
            )}
          </p>
        </div>
      </motion.div>
    </motion.section>
    </div>
  );
}
