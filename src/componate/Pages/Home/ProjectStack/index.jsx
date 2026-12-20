import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import styles from "./styles.module.css";
import { useT } from "../../../../i18n";
import fastnImg from "../../../../assets/images/fastn.jpg";
import highbaseImg from "../../../../assets/images/highbase.jpg";
import healingImg from "../../../../assets/images/healing-site.jpg";

// The words of each card (role, text, link labels) are in src/i18n, in the
// same order as here.
const projects = [
  {
    name: "Fastn",
    img: fastnImg,
    bg: "var(--c-card-1)",
    links: [
      { href: "#case-fastn", internal: true },
      { href: "https://fastn.ai" },
    ],
  },
  {
    name: "HIGHBASE",
    img: highbaseImg,
    bg: "var(--c-accent-deep)",
    position: "top right", // Arabic layout: the logo is on the right
    links: [
      { href: "#case-highbase", internal: true },
      { href: "https://highbasemarket.com" },
    ],
  },
  {
    name: "Healing",
    img: healingImg,
    bg: "var(--c-card-3)",
    links: [
      { href: "https://idev-therapist.vercel.app/" },
      { href: "https://github.com/202212-GIZ-YE-FEW/iDev" },
    ],
  },
];

// One card of the deck. Every card fills the whole pane with its own shade of
// green and shows the site screenshot as a framed picture. While the next card
// slides up over it, the covered card shrinks back and darkens.
function Card({ project, index, total, progress }) {
  const t = useT();
  const words = t.projects[index];
  const behind = total - 1 - index; // how many cards will end up on top of it
  const start = total > 1 ? index / (total - 1) : 0;
  const scale = useTransform(progress, [start, 1], [1, 1 - behind * 0.04]);
  const brightness = useTransform(progress, [start, 1], [1, 1 - behind * 0.2]);
  const filter = useTransform(brightness, (b) => `brightness(${b})`);

  return (
    <section className={styles.slot}>
      <motion.article
        className={styles.card}
        style={{ scale, filter, backgroundColor: project.bg }}
      >
        <img
          className={styles.shot}
          src={project.img}
          alt={t.projectAlt(project.name)}
          style={{ objectPosition: project.position }}
        />
        <div className={styles.body}>
          <p className={styles.count}>
            0{index + 1} / 0{total}
          </p>
          <h2 className={styles.name}>{project.name}</h2>
          <p className={styles.role}>{words.role}</p>
          <p className={styles.text}>{words.text}</p>
          <p className={styles.links}>
            {project.links.map((l, i) => (
              l.internal ? (
                <a key={l.href} href={l.href}>{words.links[i]} ↓</a>
              ) : (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                  {words.links[i]} ↗
                </a>
              )
            ))}
          </p>
        </div>
      </motion.article>
    </section>
  );
}

export default function ProjectStack() {
  // Progress of the page scroll through the stack: 0 at the first card,
  // 1 when the last card has fully arrived.
  const stack = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stack,
    offset: ["start start", "end end"],
  });

  return (
    <div className={styles.stack} ref={stack}>
      {projects.map((p, i) => (
        <Card
          key={p.name}
          project={p}
          index={i}
          total={projects.length}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}
