import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import styles from "./styles.module.css";
import fastnImg from "../../../../assets/images/fastn.jpg";
import highbaseImg from "../../../../assets/images/highbase.jpg";
import healingImg from "../../../../assets/images/healing-site.jpg";

const projects = [
  {
    name: "Fastn",
    role: "Lead QA Engineer · 2024 – 2026",
    text: "Led QA for an integration platform. A Playwright layer over the Karate API suite cut regression time by 90%.",
    img: fastnImg,
    bg: "#0e4a1c",
    links: [{ label: "Website", href: "https://fastn.ai" }],
  },
  {
    name: "HIGHBASE",
    role: "QA Engineer · 2025 – Present",
    text: "First QA hire for a bilingual B2B marketplace. Built the E2E automation framework from scratch.",
    img: highbaseImg,
    bg: "#1f7a34",
    position: "top right", // Arabic layout: the logo is on the right
    links: [{ label: "Website", href: "https://highbasemarket.com" }],
  },
  {
    name: "Healing",
    role: "Full-stack team project",
    text: "An online therapy booking platform, built with a team of developers.",
    img: healingImg,
    bg: "#3a9c48",
    links: [
      { label: "Demo", href: "https://idev-therapist.vercel.app/" },
      { label: "GitHub", href: "https://github.com/202212-GIZ-YE-FEW/iDev" },
    ],
  },
];

// One card of the deck. Every card fills the whole pane with its own shade of
// green and shows the site screenshot as a framed picture. While the next card
// slides up over it, the covered card shrinks back and darkens.
function Card({ project, index, total, progress }) {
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
          alt={`${project.name} website`}
          style={{ objectPosition: project.position }}
        />
        <div className={styles.body}>
          <p className={styles.count}>
            0{index + 1} / 0{total}
          </p>
          <h2 className={styles.name}>{project.name}</h2>
          <p className={styles.role}>{project.role}</p>
          <p className={styles.text}>{project.text}</p>
          <p className={styles.links}>
            {project.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label} ↗
              </a>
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
