import React from 'react'
import cv from "../../../../assets/contact-icons/cv.svg?raw"
import email from "../../../../assets/contact-icons/email.svg?raw"
import github from "../../../../assets/contact-icons/github.svg?raw"
import linkedin from "../../../../assets/contact-icons/linkedin.svg?raw"
import Icon from '../../../Icon';
import './styles.css';
export default function ContactTRL
() {
  return (
    <div className="icon-container1">
       <a href="/Jehad-CV.pdf" download="Jehad CV.pdf" title="Download my CV">
        <Icon svg={cv} label="Download CV" className="icon-image1" />
      </a>
      <a href="mailto:engjehadali5@gmail.com" target="_blank" rel="noopener noreferrer">
        <Icon svg={email} label="Email" className="icon-image1" />
      </a>
      <a href="https://github.com/Jehadalmaliki" target="_blank" rel="noopener noreferrer">
        <Icon svg={github} label="GitHub" className="icon-image1" />
      </a>
      <a href="https://www.linkedin.com/in/jehad-almuliki-ali/" target="_blank" rel="noopener noreferrer">
        <Icon svg={linkedin} label="LinkedIn" className="icon-image1" />
      </a>

    </div>
  )
}
