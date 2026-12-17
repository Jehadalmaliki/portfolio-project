import "./styles.css";

// An icon drawn in the colours of the current theme. `svg` is the text of
// an .svg file (imported with "?raw"). The icon files are drawn in the
// site green with black details; here the green becomes the theme's accent
// colour and the black its background colour, so the icons change with
// the theme. (An <img> cannot do that: its colours are fixed in the file.)
export default function Icon({ svg, label, className = "" }) {
  const html = svg
    .replace(/#43ee61/gi, "var(--c-accent)")
    .replace(/#000000/gi, "var(--c-bg)");
  return (
    <span
      className={`themedIcon ${className}`}
      role="img"
      aria-label={label}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
