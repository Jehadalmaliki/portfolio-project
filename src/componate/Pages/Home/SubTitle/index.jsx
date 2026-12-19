import React from 'react'
import './styles.css';
import { useT } from "../../../../i18n";
function SubTite() {
  const { subtitleLead, adjectives } = useT().hero;
  return (
    <div>
        <div className="rotatingText">
  <div className="rotatingText-content">
    <p className="rotatingText-description">
      {subtitleLead}
    </p>

    {adjectives.map((word) => (
      <h2 className="rotatingText-adjective" key={word}>{word}</h2>
    ))}
  </div>
</div>
    </div>
  )
}

export default SubTite