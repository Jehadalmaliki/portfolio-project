import { motion } from "framer-motion";
import styles from "./styles.module.css";

const COUNT = 24;

// A fixed "random" number between 0 and 1 for each bar, so the pattern is
// the same on every visit.
const random = (n) => {
  const x = Math.sin(n) * 43758.5453123;
  return x - Math.floor(x);
};

// Each bar starts hidden behind its edge, by a different amount (0 to -0.5
// of the layer's height). As `progress` goes up the bars slide in, so the
// ones hidden least show first and reach furthest.
const makeBars = (seed) =>
  Array.from({ length: COUNT }, (_, i) => -0.5 * random(i + seed));

const edges = [
  { name: "edgeBarsTop", starts: makeBars(1000) },
  { name: "edgeBarsBottom", starts: makeBars(7) },
];

// Bars of green light, side by side across the full width, that come in from
// the top and bottom edges and go back out. `progress` is a motion value:
// 0 = all bars hidden, 1 = every bar covers the whole layer. The parent
// links it to the scroll.
export default function EdgeBars({ progress, className = "" }) {
  return (
    <motion.div
      className={`${styles.edgeBars} ${className}`}
      style={{ "--p": progress }}
      aria-hidden="true"
    >
      {edges.map((edge) => (
        <div key={edge.name} className={styles[edge.name]}>
          {edge.starts.map((start, i) => (
            <span key={i} style={{ "--h0": start }} />
          ))}
        </div>
      ))}
    </motion.div>
  );
}
