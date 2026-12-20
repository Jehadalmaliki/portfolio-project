import React from 'react'
import './AnimatedSentence.css';
import { motion } from "framer-motion";
import { useLang, useT } from "../../../../i18n";

function Content() {
  const lang = useLang();
  const { sentence } = useT().hero;
  // Letters appear one by one (whole words in Arabic). They are grouped by word so that a line
  // can only break between words, never in the middle of one.
  let position = 0;
  const words = sentence.split(" ").map((word) => {
    const start = position;
    position += word.length;
    return { word, start };
  });

  return (
    <div className="sentence-container">
      {words.map(({ word, start }, w) => (
        <span className="sentence-word" key={w}>
          {/* Arabic letters join up, so an Arabic word stays in one piece. */}
          {(lang === "ar" ? [word] : word.split("")).map((letter, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (start + i) * 0.03 }}
              whileHover={{ scale: 1.2 }}
            >
              {letter}
            </motion.span>
          ))}
        </span>
      ))}
    </div>
  );
}

export default Content
