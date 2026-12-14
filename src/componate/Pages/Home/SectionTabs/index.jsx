import styles from "./styles.module.css";
import { sections, scrollToSection, useActiveSection } from "./sections";

// Small screens only: a bar of file tabs. The tab of the section you
// are in lights up; sections you have passed stay half lit.
export default function SectionTabs() {
  const active = useActiveSection();

  return (
    <nav className={styles.bar} aria-label="Sections">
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
