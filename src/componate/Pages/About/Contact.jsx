import { useState } from "react";
import { motion } from "framer-motion";
import styles from "./styles.module.css";

const EMAIL = "engjehadali5@gmail.com";
const SUBJECT = "QA-1235: we need a QA lead";
const BODY = "Hi Jehad,\n\nI saw your portfolio and would like to talk about ";

// The main button opens a new Gmail message in a browser tab, with my
// address, the subject and the first line already filled in. Most visitors
// use Gmail in the browser; a plain "mailto:" link does nothing for them
// unless they have set up a mail app on their computer.
const GMAIL_LINK =
  "https://mail.google.com/mail/?view=cm&fs=1" +
  `&to=${encodeURIComponent(EMAIL)}` +
  `&su=${encodeURIComponent(SUBJECT)}` +
  `&body=${encodeURIComponent(BODY)}`;

// For visitors who use a mail app (Outlook, Apple Mail…) instead.
const MAIL_LINK =
  `mailto:${EMAIL}` +
  `?subject=${encodeURIComponent(SUBJECT)}` +
  `&body=${encodeURIComponent(BODY)}`;

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jehad-almuliki-ali/" },
  { label: "GitHub", href: "https://github.com/Jehadalmaliki" },
  { label: "Download CV", href: "/Jehad-CV.pdf", download: "Jehad CV.pdf" },
];

const steps = ["Ship fast.", "Skip the testing.", "Let users find the bugs first."];

// Contact, written as a bug ticket: the "bug" is that the visitor's team has
// no QA lead, and the fix is to assign the ticket to me. Pressing the button
// flips the ticket from OPEN to ASSIGNED and opens a ready-made email to me.
export default function Contact() {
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
    <section id="contact" className={styles.contact}>
      <h2 className={styles.heading}>Contact</h2>
      <p className={styles.contactLead}>
        I have filed 1,234 bugs. The next ticket is yours.
      </p>

      <motion.article
        className={styles.ticket}
        initial={{ opacity: 0, y: 60, rotate: -2 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ amount: 0.25 }}
        transition={{ type: "spring", stiffness: 120, damping: 16 }}
      >
        <header className={styles.ticketHead}>
          <span className={styles.ticketId}>QA-1235</span>
          <span className={assigned ? styles.statusAssigned : styles.statusOpen}>
            {assigned ? "Assigned" : "Open"}
          </span>
          <span className={styles.priority}>▲ Priority: critical</span>
        </header>

        <h3 className={styles.ticketTitle}>Your product needs a QA lead</h3>

        <dl className={styles.fields}>
          <div>
            <dt>Reporter</dt>
            <dd>You</dd>
          </div>
          <div>
            <dt>Assignee</dt>
            <dd>
              {assigned ? "Jehad Almoliki" : <span className={styles.unassigned}>Unassigned</span>}
            </dd>
          </div>
          <div>
            <dt>Environment</dt>
            <dd>Remote · Taiz, Yemen (UTC+3)</dd>
          </div>
        </dl>

        <div className={styles.ticketBody}>
          <div>
            <h4>Steps to reproduce</h4>
            <ol>
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div>
            <h4>Expected result</h4>
            <p>Bugs are caught before the release, not after.</p>
            <h4>Actual result</h4>
            <p>Nobody owns quality. Yet.</p>
          </div>
        </div>

        <footer className={styles.ticketActions}>
          <motion.a
            className={styles.assign}
            href={GMAIL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setAssigned(true)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            {assigned ? "✓ Assigned. Your email is open in a new tab" : "Assign to Jehad →"}
          </motion.a>
          <ul className={styles.ticketLinks}>
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  download={link.download}
                  target={link.download ? undefined : "_blank"}
                  rel={link.download ? undefined : "noopener noreferrer"}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </footer>

        {/* The stamp that lands on the ticket when it is assigned. */}
        {assigned && (
          <motion.span
            className={styles.stamp}
            aria-hidden="true"
            initial={{ scale: 3, opacity: 0, rotate: -30 }}
            animate={{ scale: 1, opacity: 1, rotate: -12 }}
            transition={{ type: "spring", stiffness: 300, damping: 14 }}
          >
            Assigned
          </motion.span>
        )}
      </motion.article>

      <p className={styles.contactMail}>
        Not on Gmail? <a href={MAIL_LINK}>Open your mail app</a> or write to{" "}
        <strong>{EMAIL}</strong>
        <button type="button" className={styles.copy} onClick={copyEmail}>
          {copied ? "✓ copied" : "copy"}
        </button>
      </p>
    </section>
  );
}
