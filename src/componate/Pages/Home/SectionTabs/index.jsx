import { useEffect, useRef } from "react";
import styles from "./styles.module.css";
import { sections, scrollToSection, useActiveSection } from "./sections";

// Small screens only: a bar of file tabs. The tab of the section you
// are in lights up; sections you have passed stay half lit.
export default function SectionTabs() {
  const active = useActiveSection();
  const bar = useRef(null);

  // The bar is wider than a phone screen, so slide it sideways to keep the
  // current tab in view. (Only the bar moves; the page is not scrolled.)
  useEffect(() => {
    const nav = bar.current;
    const tab = nav && nav.children[active];
    if (!tab) return;
    nav.scrollTo({
      left: tab.offsetLeft - (nav.clientWidth - tab.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  return (
    <nav className={styles.bar} aria-label="Sections" ref={bar} dir="ltr">
      {sections.map((section, i) => (
        <button
          key={section.id}
          type="button"
          className={`${styles.tab} ${i === active ? styles.active : ""} ${
            i < active ? styles.passed : ""
          }`}
          aria-current={i === active ? "true" : undefined}
          onClick={() => scrollToSection(section.id)}
        >
          {section.label}
        </button>
      ))}
    </nav>
  );
}
