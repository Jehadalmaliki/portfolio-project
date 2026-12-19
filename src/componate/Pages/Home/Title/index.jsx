import React from 'react';
import { motion } from 'framer-motion';
import './styles.css';
import { useT } from "../../../../i18n";

const Title = () => {
  const { title } = useT().hero;
  return (
    <motion.h1
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className='title'
    >
      <motion.span
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className='title-word'
      >
        {title.pre && <>{title.pre}&nbsp;</>}
        <motion.span
          whileHover={{ scale: 1.2 }}
          className='title-letter'
        >
          {title.word}
        </motion.span>
        &nbsp;{title.post}
      </motion.span>
      <motion.span
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.75 }}
        className='title-word'
      >
        {title.line2}
      </motion.span>
    </motion.h1>
    
  );
};

export default Title;
