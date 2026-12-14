import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import  "./NavbarRtl.styles.css";
import { scrollToSection } from "../../Pages/Home/SectionTabs/sections";
export function Navbar() {
  const [hovered, setHovered] = useState(null);

  const handleMouseEnter = (index) => {
    setHovered(index);
  };

  const handleMouseLeave = () => {
    setHovered(null);
  };
  return (
    <motion.nav  className="nav">
        <motion.ul     className="ul">
        </motion.ul>
      
      <motion.ul className="ul">
        <motion.li
         
          onMouseEnter={() => handleMouseEnter(1)}
          onMouseLeave={() => handleMouseLeave()}
        >
          <Link
            to="/#work"
            onClick={() => scrollToSection("work")}
            className="a"
          >
   Works
          
          </Link>
        </motion.li>
        <motion.li
         
          className="li"
          onMouseEnter={() => handleMouseEnter(2)}
          onMouseLeave={() => handleMouseLeave()}
        >
          <Link
            to="/#about"
            onClick={() => scrollToSection("about")}
            className="a"
          >
     About
          </Link>
        
        </motion.li>
      </motion.ul>
      
    </motion.nav>
  );
}
