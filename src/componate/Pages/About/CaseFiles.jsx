import { useEffect, useRef, useState } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import styles from "./styles.module.css";
import { caseStudies } from "../../../data/caseStudies";
import { useData, useT } from "../../../i18n";

const pad = (n) => String(n).padStart(2, "0");

// Split a paragraph into sentences, so each one can be a line of the diff.
const sentences = (text) => text.match(/[^.]+\.?/g).map((s) => s.trim()).filter(Boolean);

// "90%" counts up from 0; a value with no leading number ("1st") is shown as is.
function CountUp({ value }) {
  const ref = useRef(null);
  const seen = useInView(ref, { amount: 0.8 });
  const still = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : null;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (target === null || !seen) return;
    if (still || target < 10) {
      setN(target);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [seen, still, target]);

  return (
    <strong ref={ref}>
      {target === null ? value : `${target < 10 ? target : n}${match[2]}`}
    </strong>
  );
}

const lines = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.35 } },
};
const line = {
  hidden: { opacity: 0, x: 18 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35 } },
};

// The two halves come in from their own side, and leave the same way.
const half = (side) => ({
  hidden: { opacity: 0, x: side * 120 },
  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: "easeOut" } },
  exit: { opacity: 0, x: side * 120, transition: { duration: 0.3, ease: "easeIn" } },
});
const leftHalf = half(-1);
const rightHalf = half(1);

// The background of the section: a git graph. Branches leave the main line,
// run beside it and merge back, with a point of light travelling along each
// one, like work flowing into a merge. Every path is 1000 units long
// (pathLength), so one animation fits them all.
const branches = [
  { d: "M -20 400 H 1220", color: "var(--c-accent)", time: 9, delay: 0 },
  { d: "M 60 400 C 180 400, 180 180, 320 180 H 620 C 760 180, 760 400, 900 400", color: "var(--c-blue)", time: 7, delay: -2 },
  { d: "M 240 400 C 360 400, 360 620, 500 620 H 820 C 960 620, 960 400, 1100 400", color: "var(--c-teal)", time: 8, delay: -5 },
  { d: "M 380 180 C 470 180, 470 60, 580 60 H 900 C 1010 60, 1010 180, 1220 180", color: "var(--c-purple)", time: 11, delay: -3 },
  { d: "M -20 620 H 120 C 220 620, 220 740, 340 740 H 1220", color: "var(--c-yellow)", time: 13, delay: -7 },
];
const commits = [
  [60, 400], [240, 400], [900, 400], [1100, 400],
  [320, 180], [620, 180], [500, 620], [820, 620],
  [580, 60], [900, 60], [340, 740], [760, 740],
];

function CaseBackdrop() {
  return (
    <div className={styles.caseBackdrop} aria-hidden="true">
      <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        {branches.map((b) => (
          <g key={b.d} stroke={b.color} fill="none">
            <path d={b.d} className={styles.branchLine} />
            <path
              d={b.d}
              pathLength="1000"
              className={styles.branchLight}
              style={{ animationDuration: `${b.time}s`, animationDelay: `${b.delay}s` }}
            />
          </g>
        ))}
        {commits.map(([x, y], i) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="6"
            className={styles.branchCommit}
            style={{ animationDelay: `${-i * 0.45}s` }}
          />
        ))}
      </svg>
    </div>
  );
}

// The detail behind "Selected QA work": a slider split in two. The left half
// is the headline of the case (company, the number, a preview, the checks);
// the right half is the work, drawn as a merged pull request. Changing case
// slides the old halves out to the sides and the new ones in.
// On roomy screens the section is pinned and scrolling changes the case: each
// case gets one screen of scrolling, then the page moves on.
// The "Inspect … case file" links (#case-fastn, #case-highbase) scroll here
// and open the matching case.
export default function CaseFiles() {
  const t = useT();
  const { caseStudies } = useData();
  const ref = useRef(null);
  const hold = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.25 });
  const still = useReducedMotion();
  const [active, setActive] = useState(0);
  const [roomy, setRoomy] = useState(false);
  const pinned = roomy && !still;

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1000px) and (min-height: 880px)");
    const update = () => setRoomy(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // While pinned, the scroll position picks the case.
  const { scrollYProgress } = useScroll({ target: hold, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (pinned) setActive(Math.min(caseStudies.length - 1, Math.floor(p * caseStudies.length)));
  });

  const count = caseStudies.length;
  const study = caseStudies[active];
  const context = sentences(study.context);

  // Pinned: scroll to the case's place and let the scroll select it.
  const show = (i) => {
    if (pinned) {
      document
        .getElementById(`case-${caseStudies[i].slug}`)
        ?.scrollIntoView({ behavior: "smooth" });
    } else setActive(i);
  };
  const go = (step) => show((active + step + count) % count);

  // Open the right case when one of its links is clicked, or on arrival
  // with the link already in the address.
  useEffect(() => {
    const open = (hash) => {
      const i = caseStudies.findIndex((c) => `#case-${c.slug}` === hash);
      if (i >= 0 && !pinned) setActive(i);
    };
    open(window.location.hash);
    const onClick = (e) => {
      const link = e.target.closest?.('a[href^="#case-"]');
      if (link) open(link.getAttribute("href"));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pinned]);

  return (
    <section
      id="case-files"
      className={styles.caseFiles}
      ref={hold}
      style={pinned ? { height: `${(count + 1) * 100}vh` } : undefined}
    >
      {/* Targets for the #case-… links. Pinned, each sits where its case shows. */}
      {caseStudies.map((c, i) => (
        <span
          key={c.slug}
          id={`case-${c.slug}`}
          className={styles.caseAnchor}
          style={pinned ? { top: `${(i + 0.5) * 100}vh` } : undefined}
        />
      ))}

      <div className={`${styles.caseStage} ${pinned ? styles.caseSticky : ""}`} ref={ref}>
      <CaseBackdrop />

      <div className={styles.caseTop}>
        <h2 className={styles.heading}>{t.headings.cases}</h2>
        <div className={styles.caseNav}>
          <button type="button" onClick={() => go(-1)} aria-label={t.cases.previous}>
            ←
          </button>
          {caseStudies.map((c, i) => (
            <button
              key={c.slug}
              type="button"
              className={i === active ? styles.caseTabOn : undefined}
              aria-pressed={i === active}
              onClick={() => show(i)}
            >
              {pad(i + 1)} {c.company}
            </button>
          ))}
          <button type="button" onClick={() => go(1)} aria-label={t.cases.next}>
            →
          </button>
        </div>
      </div>

      <div className={styles.caseSplit}>
        {/* Left half: the headline. */}
        <div className={styles.caseLeft}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={study.slug}
              className={styles.caseLeftIn}
              variants={leftHalf}
              initial="hidden"
              animate={seen ? "show" : "hidden"}
              exit="exit"
            >
              <p className={styles.caseCount}>
                {t.cases.count} {pad(active + 1)} <span>/ {pad(count)}</span>
              </p>
              <p className={styles.caseCompany}>{study.company}</p>
              <p className={styles.prNumber}>
                <CountUp value={study.resultValue} />
                <span>{study.resultLabel}</span>
              </p>
              <a
                className={styles.prPreview}
                href={study.site}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={study.image} alt={study.imageAlt} />
                <span>{t.cases.preview(study.company)}</span>
              </a>
              <motion.ul className={styles.prChecks} variants={lines}>
                {study.tools.map((tool) => (
                  <motion.li key={tool} variants={line}>
                    <span>✓</span> {tool}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right half: the work, as a merged pull request. */}
        <div className={styles.caseRight}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={study.slug}
              variants={rightHalf}
              initial="hidden"
              animate={seen ? "show" : "hidden"}
              exit="exit"
            >
              <header className={styles.prHead}>
                <span className={styles.prMerged}>{t.cases.merged}</span>
                <h3>
                  {study.title} <span>#{pad(active + 1)}</span>
                </h3>
                <p>
                  <b>jehad</b> {t.cases.mergedInto(study.contributions.length)}{" "}
                  <code>{study.slug}:main</code> · {study.role} · {study.period}
                </p>
              </header>

              <p className={styles.prSummary}>{study.summary}</p>

              <p className={styles.diffFile} dir="ltr">quality/{study.slug}.md</p>
              <motion.ol className={styles.diffLines} variants={lines}>
                <motion.li variants={line} className={styles.diffHunk}>
                  {t.cases.whereStarted}
                </motion.li>
                {context.map((text) => (
                  <motion.li key={text} variants={line}>
                    {text}
                  </motion.li>
                ))}
                <motion.li variants={line} className={styles.diffHunk}>
                  {t.cases.whatAdded}
                </motion.li>
                {study.contributions.map((text) => (
                  <motion.li key={text} variants={line} className={styles.diffAdd}>
                    {text}
                  </motion.li>
                ))}
              </motion.ol>

              <footer className={styles.prMerge}>
                <span aria-hidden="true">✓</span>
                <p>
                  <b>{t.cases.result}</b>
                  {study.result}
                </p>
              </footer>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      {pinned ? (
        /* Pinned: the line along the bottom edge, like the one under
           "Selected QA work". It grows one step per case: half for the
           first of two, full for the second. */
        <div className={`${styles.zoomTrack} ${styles.caseTrack}`} aria-hidden="true">
          <motion.span
            className={styles.zoomFill}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: seen ? (active + 1) / count : 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
          />
        </div>
      ) : (
        <div className={styles.caseDots} aria-hidden="true">
          {caseStudies.map((c, i) => (
            <span key={c.slug} className={i === active ? styles.caseDotOn : undefined} />
          ))}
        </div>
      )}
      </div>
    </section>
  );
}
