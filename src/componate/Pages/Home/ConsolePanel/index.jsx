import { AnimatePresence, motion } from "framer-motion";
import styles from "./styles.module.css";
import { sections, scrollToSection, useActiveSection } from "../SectionTabs/sections";

// Wide screens only: a "console.log" panel fixed on the right. It slides in
// when you reach the About section and starts from there. Each further section
// adds its lines of code; scrolling back up removes them again.
// Height of one line in px (1.2rem in the stylesheet). The blocks animate to
// a height in px on purpose: animating to "auto" makes framer-motion measure
// the element and reset the page scroll, which stops a smooth scroll halfway.
const LINE_HEIGHT = 19.2;

export default function ConsolePanel() {
  const active = useActiveSection();
  const visible = active >= 1; // hidden during the hero (index 0)
  const shown = sections.slice(1, active + 1);

  // Line number of the first line of each block (comment line included).
  let next = 1;
  const starts = shown.map((section) => {
    const start = next;
    next += section.code.length + 2; // comment + code + blank line
    return start;
  });

  return (
    <AnimatePresence>
      {visible && (
    <motion.aside
      className={styles.panel}
      aria-label="Sections"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <p className={styles.file}>console.log</p>
      <div className={styles.code}>
        <AnimatePresence initial={false}>
          {shown.map((section, i) => (
            <motion.div
              key={section.id}
              className={`${styles.block} ${i === shown.length - 1 ? styles.current : ""}`}
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: (section.code.length + 2) * LINE_HEIGHT,
                opacity: 1,
              }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <button
                type="button"
                className={styles.line}
                onClick={() => scrollToSection(section.id)}
              >
                <span className={styles.number}>{starts[i]}</span>
                <span className={styles.comment}>// {section.label}</span>
              </button>
              {section.code.map((text, n) => (
                <p key={n} className={styles.line}>
                  <span className={styles.number}>{starts[i] + n + 1}</span>
                  <span>{text}</span>
                </p>
              ))}
              <p className={styles.line}>
                <span className={styles.number}>
                  {starts[i] + section.code.length + 1}
                </span>
                <span>&nbsp;</span>
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.aside>
      )}
    </AnimatePresence>
  );
}
