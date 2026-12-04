import React from "react";
import Reveal from "./Reveal";

const SectionHeader = ({ id, eyebrow, title, description }) => (
  <Reveal className="section-header">
    <span className="section-eyebrow">{eyebrow}</span>
    <h2 id={id} className="section-title">
      {title}
    </h2>
    {description && <p className="section-desc">{description}</p>}
  </Reveal>
);

export default SectionHeader;
