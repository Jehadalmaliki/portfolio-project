import styles from "./styles.module.css";
import JehadAliText from "../Logo";
import { useT } from "../../../../i18n";
import { scrollToSection, useActiveSection } from "../SectionTabs/sections";

// The nav bar: logo on the left, links on the right, green line underneath.
// It stays fixed at the top while you are in the top section (the hero)
// and slides away once you reach the About section.
export default function TopBar() {
  const t = useT().nav;
  const pastHero = useActiveSection() >= 1;

  return (
    <header
      className={`${styles.bar} ${pastHero ? styles.hidden : ""}`}
      aria-hidden={pastHero}
    >
      <button
        type="button"
        className={styles.logo}
        aria-label={t.backToTop}
        onClick={() => scrollToSection("top")}
      >
        <JehadAliText />
      </button>
      <nav className={styles.links} aria-label="Main">
        <button type="button" onClick={() => scrollToSection("work")}>
          {t.works}
        </button>
        <button type="button" onClick={() => scrollToSection("about")}>
          {t.about}
        </button>
      </nav>
    </header>
  );
}
