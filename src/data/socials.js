import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { Bio } from "./profile";

export const socialLinks = [
  { label: "GitHub", href: Bio.github, icon: FaGithub },
  { label: "LinkedIn", href: Bio.linkedin, icon: FaLinkedinIn },
  { label: "Instagram", href: Bio.insta, icon: FaInstagram },
];
