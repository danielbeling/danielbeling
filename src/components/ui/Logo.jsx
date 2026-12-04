import React from "react";

const Logo = ({ onClick }) => (
  <a href="#about" className="logo" onClick={onClick} aria-label="Daniel Beling - voltar ao início">
    <span className="logo-text">
      <span>&lt;</span>Daniel<span>/</span>Beling<span>&gt;</span>
    </span>
  </a>
);

export default Logo;
