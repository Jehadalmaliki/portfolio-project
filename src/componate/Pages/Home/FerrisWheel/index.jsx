import React from 'react';
import Icon from '../../../Icon';
import './styles.css';
import { motion } from 'framer-motion';
import k6Icon from '../../../../assets/tech-icons/k6.svg?raw';
import postmanIcon from '../../../../assets/tech-icons/postman.svg?raw';
import jiraIcon from '../../../../assets/tech-icons/jira.svg?raw';
import posthogIcon from '../../../../assets/tech-icons/posthog.svg?raw';
import githubActionsIcon from '../../../../assets/tech-icons/githubactions.svg?raw';
import linearIcon from '../../../../assets/tech-icons/linear.svg?raw';
import gitIcon from '../../../../assets/tech-icons/git.svg?raw';
import javascriptIcon from '../../../../assets/tech-icons/javascript.svg?raw';
function FerrisWheel() {
  const ferrisOfTechs = [
    { name: 'k6', icon: k6Icon },
    { name: 'Postman', icon: postmanIcon },
    { name: 'Jira', icon: jiraIcon },
    { name: 'PostHog', icon: posthogIcon },
    { name: 'GitHub Actions', icon: githubActionsIcon },
    { name: 'Linear', icon: linearIcon },
    { name: 'Git', icon: gitIcon },
    { name: 'JavaScript', icon: javascriptIcon },
  ];

  return (
    <div className="FerrisWheel " >
      {ferrisOfTechs.map((tech, index) => (
        <motion.div
          className="ferris-wheel-techs"
          key={tech.name}
          initial="initial"
          animate={['animate', 'initialHide']}
          variants={{
            initial: {
              opacity: 0,
             
            },
            initialHide: {
              opacity: 1,
              transition: {
                delay: index + 1,
              },
            
            },
            animate: {
              rotate: -360,
              transition: {
                duration: ferrisOfTechs.length,
                repeat: Infinity,
                delay: index + 1,
                ease: 'linear',
               
              },
            },
          }}
         
        >
          <div className="image-parent">
            <Icon className="tech-icon" svg={tech.icon} label={tech.name} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default FerrisWheel;
