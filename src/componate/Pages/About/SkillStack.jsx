import { motion } from "framer-motion";
import styles from "./styles.module.css";
import { services } from "../../../data/profile";
import { useData, useT } from "../../../i18n";

// "What I do" as a stack of cards. Every card sticks near the top of the
// screen, each one a little lower than the one before, so the next card
// slides up over the last and the earlier ones stay visible as a pile.

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.22, delayChildren: 0.2 } },
};
const row = {
  hidden: { opacity: 0, x: -14 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35 } },
};
const view = { initial: "hidden", whileInView: "show", viewport: { amount: 0.6 } };

function Rows({ children }) {
  return (
    <motion.ul className={styles.screenRows} variants={list} {...view}>
      {children}
    </motion.ul>
  );
}

// One small "screen" per skill, drawn in code. They are illustrations of the
// kind of work, not real results.
const screens = {
  automate: {
    file: "$ npx playwright test",
    body: (
      <Rows>
        {["login.spec.ts", "checkout.spec.ts", "search.spec.ts", "arabic-rtl.spec.ts"].map((f) => (
          <motion.li key={f} variants={row}>
            <span className={styles.ok}>✓</span> {f}
          </motion.li>
        ))}
        <motion.li variants={row} className={styles.screenSum}>
          4 passed · regression suite green
        </motion.li>
      </Rows>
    ),
  },
  api: {
    file: "orders.feature",
    body: (
      <Rows>
        {[
          ["POST", "/auth/token", "200", true],
          ["GET", "/orders", "200", true],
          ["GET", "/orders/0", "404", false],
          ["DELETE", "/orders/1  (no token)", "401", false],
        ].map(([m, path, code, good]) => (
          <motion.li key={path} variants={row} className={styles.apiRow}>
            <b>{m}</b>
            <span>{path}</span>
            <em className={good ? styles.ok : styles.warn}>{code}</em>
          </motion.li>
        ))}
        <motion.li variants={row} className={styles.screenSum}>
          every status matches the contract
        </motion.li>
      </Rows>
    ),
  },
  load: {
    file: "$ k6 run load.js",
    body: (
      <>
        <div className={styles.bars} aria-hidden="true">
          {[18, 30, 44, 60, 78, 92, 100, 96, 70, 40].map((h, i) => (
            <motion.span
              key={i}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ amount: 0.6 }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.09, ease: "easeOut" }}
              style={{ height: `${h}%` }}
              className={h >= 96 ? styles.barPeak : undefined}
            />
          ))}
        </div>
        <p className={styles.screenSum}>ramp up → peak → ramp down · watching p95</p>
      </>
    ),
  },
  "ai-eval": {
    file: "promptfoo eval",
    body: (
      <Rows>
        {[
          ["answers the question", 92, true],
          ["stays on topic", 86, true],
          ["no made-up facts", 48, false],
          ["same answer twice", 78, true],
        ].map(([label, score, good]) => (
          <motion.li key={label} variants={row} className={styles.evalRow}>
            <span>{label}</span>
            <i>
              <motion.b
                className={good ? undefined : styles.evalBad}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: score / 100 }}
                viewport={{ amount: 0.6 }}
                transition={{ duration: 0.7, delay: 0.5 }}
              />
            </i>
            <em className={good ? styles.ok : styles.bad}>{good ? "pass" : "flag"}</em>
          </motion.li>
        ))}
      </Rows>
    ),
  },
  release: {
    file: "release-gate.md",
    body: (
      <>
        <Rows>
          {["regression suite green", "no open blockers", "performance within budget", "QA sign-off"].map(
            (t) => (
              <motion.li key={t} variants={row}>
                <span className={styles.ok}>☑</span> {t}
              </motion.li>
            )
          )}
        </Rows>
        <motion.span
          className={styles.shipStamp}
          initial={{ opacity: 0, scale: 2.2, rotate: -22 }}
          whileInView={{ opacity: 1, scale: 1, rotate: -9 }}
          viewport={{ amount: 0.6 }}
          transition={{ delay: 1.3, type: "spring", stiffness: 300, damping: 16 }}
        >
          ready to ship
        </motion.span>
      </>
    ),
  },
};

export default function SkillStack() {
  const t = useT();
  const { services } = useData();
  return (
    <ol className={styles.stack}>
      {services.map((s, i) => {
        const screen = screens[s.stage];
        return (
          <li
            key={s.stage}
            className={styles.stackCard}
            style={{ "--i": i }}
          >
            <div className={styles.stackText}>
              <span className={styles.stackNum}>{i + 1}</span>
              <p className={styles.stackStage}>{t.stage}: {s.stage}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className={styles.tags}>
                {s.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className={styles.stackVis}>
              {screen && (
                <div className={styles.screen} dir="ltr">
                  <p className={styles.screenBar}>
                    <span aria-hidden="true">● ● ●</span> {screen.file}
                  </p>
                  <div className={styles.screenBody}>{screen.body}</div>
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
