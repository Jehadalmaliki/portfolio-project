import React from 'react'
import cv from "../../../../assets/contact-icons/cv.svg"
import email from "../../../../assets/contact-icons/email.svg"
import github from "../../../../assets/contact-icons/github.svg"
import linkedin from "../../../../assets/contact-icons/linkedin.svg"
import './styles.css';
export default function ContactTRL
() {
  return (
    <div className="icon-container1">
       <a href="/Jehad-CV.pdf" download="Jehad CV.pdf" title="Download my CV">
        <img src={cv} alt="Download CV" className="icon-image1" />
      </a>
      <a href="mailto:engjehadali5@gmail.com" target="_blank" rel="noopener noreferrer">
        <img src={email} alt="Email" className="icon-image1" />
      </a>
      <a href="https://github.com/Jehadalmaliki" target="_blank" rel="noopener noreferrer">
        <img src={github} alt="GitHub" className="icon-image1"/>
      </a>
      <a href="https://www.linkedin.com/in/jehad-almuliki-ali/" target="_blank" rel="noopener noreferrer">
        <img src={linkedin} alt="LinkedIn" className="icon-image1"/>
      </a>

    </div>
  )
}
