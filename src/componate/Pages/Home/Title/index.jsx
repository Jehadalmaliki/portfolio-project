import React from 'react';
import { motion } from 'framer-motion';
import './styles.css';

const Title = () => {
  return (
    <motion.div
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
        I&nbsp;
        <motion.span
          whileHover={{ scale: 1.2 }}
          className='title-letter'
        >
          break
        </motion.span>
        &nbsp;software
      </motion.span>
      <motion.span
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.75 }}
        className='title-word'
      >
        before users do.
      </motion.span>
    </motion.div>
    
  );
};

export default Title;
