import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import styles from "./styles.module.css";
import AboutIntro from "./AboutIntro";
import Pipeline from "./Pipeline";
import QaWords from "./QaWords";
import Experience from "./Experience";
import Contact from "./Contact";
import WorkZoom from "./WorkZoom";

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

  // Scroll to a section when arriving with a link such as /about#work.
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else if (!embedded) window.scrollTo(0, 0);
  }, [hash, embedded]);

  // Contact (and the green line above it) appear only once Experience has
  // been shown completely. It stays shown after that.
  const [experienceDone, setExperienceDone] = useState(false);
  const finishExperience = useCallback(() => setExperienceDone(true), []);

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
          ← Home
        </Link>
        <nav className={styles.links} aria-label="Sections">
          <a href="#what-i-do">What I do</a>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
        </nav>
      </motion.header>
      )}

      {/* Full-width split, so its green line continues the one in the hero above. */}
      <AboutIntro embedded={embedded} />

      <main className={styles.main}>

        <section id="what-i-do" className={styles.wordsSection}>
          <QaWords />
          <motion.h2 className={styles.heading} variants={slide} {...inView}>
            What I do
          </motion.h2>
          <Pipeline />
        </section>

        <WorkZoom />

        <Experience onComplete={finishExperience} />

        {/* Green line between Experience and Contact; it draws itself when
            Experience is complete. */}
        <div className={styles.betweenLine} aria-hidden="true">
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: experienceDone ? 1 : 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={experienceDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
          <Contact />
        </motion.div>
      </main>
    </div>
  );
};
