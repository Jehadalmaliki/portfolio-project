import { useState } from "react";
import { motion } from "framer-motion";
import styles from "./styles.module.css";
import LogRain from "./LogRain";
import { useT } from "../../../i18n";

const EMAIL = "engjehadali5@gmail.com";
// Opens a new Gmail message in a browser tab, with my address, the subject
// and the first line already filled in. Most visitors use Gmail in the
// browser; a plain "mailto:" link does nothing for them unless they have set
// up a mail app on their computer.
const gmailLink = (subject, body) =>
  "https://mail.google.com/mail/?view=cm&fs=1" +
  `&to=${encodeURIComponent(EMAIL)}` +
  `&su=${encodeURIComponent(subject)}` +
  `&body=${encodeURIComponent(body)}`;

// For visitors who use a mail app (Outlook, Apple Mail…) instead.
const mailLink = (subject, body) =>
  `mailto:${EMAIL}` +
  `?subject=${encodeURIComponent(subject)}` +
  `&body=${encodeURIComponent(body)}`;

// `cv: true` marks the one whose label is translated.
const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jehad-almuliki-ali/" },
  { label: "GitHub", href: "https://github.com/Jehadalmaliki" },
  { label: "Download CV", href: "/Jehad-CV.pdf", download: "Jehad CV.pdf", cv: true },
];

// Bugs on the radar: where they sit (angle in degrees, distance from the
// centre in %). Each one lights up as the sweep passes over it.
const blips = [
  { angle: 40, dist: 62 },
  { angle: 115, dist: 38 },
  { angle: 190, dist: 74 },
  { angle: 255, dist: 50 },
  { angle: 320, dist: 30 },
];
const SWEEP = 4; // seconds for one turn of the radar

// Contact, as one centred call to action: a big headline, one button and a
// line of small print. `reveal` (opacity and scale, linked to the scroll by
// Outro) makes the words appear as the bars of light open. It keeps the bug-ticket joke: the "bug" is that the visitor's
// team has no QA lead, and pressing the button assigns the ticket to me and
// opens a ready-made email. The radar scans for bugs until then.
export default function Contact({ reveal }) {
  const t = useT().contact;
  const [assigned, setAssigned] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard not available: the address is still written out to copy by hand.
    }
  };

  return (
    <aside id="contact" className={styles.cta}>
      {/* The test logs from the Experience background carry on down here. */}
      <LogRain className={styles.rainInContact} />
      {/* A soft glow that drifts from side to side behind the words. */}
      <span className={styles.ctaGlow} aria-hidden="true" />

      <motion.div
        className={styles.ctaInner}
        style={reveal}
      >
      <div
        className={`${styles.radar} ${assigned ? styles.radarDone : ""}`}
        style={{ "--sweep": `${SWEEP}s` }}
        aria-hidden="true"
      >
        <span className={styles.radarSweep} />
        {blips.map((b) => {
          const rad = (b.angle * Math.PI) / 180;
          return (
            <span
              key={b.angle}
              className={styles.blip}
              style={{
                left: `${50 + (Math.sin(rad) * b.dist) / 2}%`,
                top: `${50 - (Math.cos(rad) * b.dist) / 2}%`,
                animationDelay: `${(b.angle / 360) * SWEEP}s`,
              }}
            />
          );
        })}
        <span className={styles.radarCore}>{assigned ? "✓" : "QA"}</span>
      </div>

      <p className={styles.ctaTicket}>
        <span dir="ltr">QA-1235</span>
        <span className={assigned ? styles.statusAssigned : styles.statusOpen}>
          {assigned ? t.assigned : t.open}
        </span>
        <span>{assigned ? t.assignee : t.nobody}</span>
      </p>

      <h2 className={styles.ctaTitle}>
        {t.title} <span>{t.title2}</span>
      </h2>

      <motion.a
        className={styles.ctaButton}
        href={gmailLink(t.subject, t.body)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => setAssigned(true)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
      >
        <i aria-hidden="true">{assigned ? "✓" : "+"}</i>
        <span>{assigned ? t.assignDone : t.assign}</span>
      </motion.a>

      <p className={styles.ctaNote}>
        {assigned
          ? t.noteDone
          : t.note(blips.length)}
      </p>

      <ul className={styles.ctaLinks}>
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              download={link.download}
              target={link.download ? undefined : "_blank"}
              rel={link.download ? undefined : "noopener noreferrer"}
            >
              {link.cv ? t.cv : link.label}
            </a>
          </li>
        ))}
      </ul>

      <p className={styles.contactMail}>
        {t.notGmail} <a href={mailLink(t.subject, t.body)}>{t.mailApp}</a> {t.orWrite}{" "}
        <strong>{EMAIL}</strong>
        <button type="button" className={styles.copy} onClick={copyEmail}>
          {copied ? t.copied : t.copy}
        </button>
      </p>
      </motion.div>
    </aside>
  );
}
