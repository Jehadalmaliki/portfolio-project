import React from 'react'
import './AnimatedSentence.css';
import { motion } from "framer-motion";

const sentence =
  "I build test automation, lead QA teams and decide when a release is ready to ship.";

function Content() {
  // Letters appear one by one. They are grouped by word so that a line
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
          {word.split("").map((letter, i) => (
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
