import styles from "./styles.module.css";
import { THEMES, setTheme, useTheme } from "../../theme/theme";
import { setLang, useLang, useT } from "../../i18n";

// A small pill in a corner of the screen: three round swatches for the
// colour theme (dark, light, pink) and a button for the language. The
// chosen swatch has a ring around it; both choices are remembered.
export default function ThemeSwitch() {
  const theme = useTheme();
  const lang = useLang();
  const t = useT().switcher;
  return (
    <div className={styles.switch} role="group" aria-label={t.theme}>
      {THEMES.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`${styles.swatch} ${styles[item.id]}`}
          aria-pressed={theme === item.id}
          aria-label={t.themes[item.id]}
          title={t.themes[item.id]}
          onClick={() => setTheme(item.id)}
        />
      ))}
      {/* Shows the language you would switch to. */}
      <button
        type="button"
        className={styles.lang}
        aria-label={t.otherLabel}
        title={t.otherLabel}
        dir="ltr"
        onClick={() => setLang(lang === "ar" ? "en" : "ar")}
      >
        {t.other}
      </button>
    </div>
  );
}
