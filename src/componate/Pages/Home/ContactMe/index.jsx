import React from 'react'
import cv from "../../../../assets/contact-icons/cv.svg?raw"
import email from "../../../../assets/contact-icons/email.svg?raw"
import github from "../../../../assets/contact-icons/github.svg?raw"
import linkedin from "../../../../assets/contact-icons/linkedin.svg?raw"
import Icon from '../../../Icon';
import './style.css';
export default function Contact
() {
  return (
    <div className="icon-container">
       <a href="/Jehad-CV.pdf" download="Jehad CV.pdf" title="Download my CV">
        <Icon svg={cv} label="Download CV" className="icon-image" />
      </a>
      <a href="mailto:engjehadali5@gmail.com" target="_blank" rel="noopener noreferrer">
        <Icon svg={email} label="Email" className="icon-image" />
      </a>
      <a href="https://github.com/Jehadalmaliki" target="_blank" rel="noopener noreferrer">
        <Icon svg={github} label="GitHub" className="icon-image" />
      </a>
      <a href="https://www.linkedin.com/in/jehad-almuliki-ali/" target="_blank" rel="noopener noreferrer">
        <Icon svg={linkedin} label="LinkedIn" className="icon-image" />
      </a>

    </div>
  )
}
