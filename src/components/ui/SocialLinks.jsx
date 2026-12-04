import React from "react";
import { socialLinks } from "../../data/socials";

const SocialLinks = ({ className = "" }) => (
  <ul className={`social-links ${className}`.trim()}>
    {socialLinks.map(({ label, href, icon: Icon }) => (
      <li key={label}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="icon-button"
          aria-label={label}
        >
          <Icon aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
