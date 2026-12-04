import React from "react";

const Logo = ({ onClick }) => (
  <a href="#about" className="logo" onClick={onClick} aria-label="Daniel Beling - voltar ao início">
    <span className="logo-mark" aria-hidden="true">
      DB
    </span>
    <span className="logo-text">
      Daniel<span>.</span>Beling
    </span>
  </a>
);

export default Logo;
