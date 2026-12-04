import React from "react";
import { navLinks } from "../../data/navigation";
import Logo from "../ui/Logo";
import SocialLinks from "../ui/SocialLinks";
import "./styles/footer.css";

const Footer = () => (
  <footer className="site-footer">
    <div className="container">
      <div className="footer-inner">
        <Logo />
        <nav aria-label="Rodapé" className="footer-nav">
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks />
      </div>
      <p className="footer-copy">
        &copy; {new Date().getFullYear()} Daniel Beling. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
