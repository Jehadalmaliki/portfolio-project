import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import styles from "./styles.module.css";
import { useT } from "../../../i18n";
import AboutIntro from "./AboutIntro";
import SkillStack from "./SkillStack";
import QaWords from "./QaWords";
import Experience from "./Experience";
import Contact from "./Contact";
import WorkZoom from "./WorkZoom";
import CaseFiles from "./CaseFiles";

const slide = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const inView = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.2 },
};

// `embedded` is used on the home page, where About follows the hero.
export const About = ({ embedded = false }) => {
  const { hash } = useLocation();
  const t = useT();
  // Scroll to a section when arriving with a link such as /about#work.
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else if (!embedded) window.scrollTo(0, 0);
  }, [hash, embedded]);

  return (
    <div
      className={`${styles.page} ${embedded ? "aboutEmbedded" : ""}`}
      id="about"
    >
      {!embedded && (
      <motion.header
        className={styles.header}
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Link to="/" className={styles.back}>
          {t.nav.home}
        </Link>
        <nav className={styles.links} aria-label="Sections">
          <a href="#what-i-do">{t.nav.whatIDo}</a>
          <a href="#work">{t.nav.work}</a>
          <a href="#experience">{t.nav.experience}</a>
        </nav>
      </motion.header>
      )}

      {/* Full-width split, so its green line continues the one in the hero above. */}
      <AboutIntro embedded={embedded} />

      <main className={styles.main}>

        <section id="what-i-do" className={styles.wordsSection}>
          <QaWords />
          <motion.h2 className={styles.heading} variants={slide} {...inView}>
            {t.headings.whatIDo}
          </motion.h2>
          <SkillStack />
        </section>

        <WorkZoom />

        <CaseFiles />

        <Experience />

        {/* A small card under the Experience history. */}
        <Contact />

      </main>
    </div>
  );
};
