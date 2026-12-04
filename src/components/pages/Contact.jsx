import React, { useRef } from "react";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiMail, FiSend } from "react-icons/fi";
import { Bio } from "../utils/constants";
import { trackPointer } from "../utils/pointer";
import Reveal from "../ui/Reveal";
import "./styles/contact.css";

const contactLinks = [
  { label: "E-mail", value: Bio.email, href: `mailto:${Bio.email}`, icon: FiMail },
  { label: "LinkedIn", value: "in/daniel-beling", href: Bio.linkedin, icon: FaLinkedinIn },
  { label: "GitHub", value: "github.com/danielbeling", href: Bio.github, icon: FaGithub },
];

const Contact = () => {
  const messageRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = messageRef.current.value.trim();
    if (!message) return;
    const whatsappUrl = `https://wa.me/${Bio.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="card contact-card" onMouseMove={trackPointer}>
          <div className="contact-info">
            <span className="section-eyebrow">Contato</span>
            <h2 id="contact-title" className="contact-title">
              Vamos construir algo <span className="text-gradient">juntos?</span>
            </h2>
            <p className="contact-text">
              Precisa de um sistema, uma automação com IA ou uma integração? Me envie uma mensagem
              e conversamos sobre o seu projeto ou oportunidade.
            </p>
            <ul className="contact-links">
              {contactLinks.map(({ label, value, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    <span className="contact-link-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span>
                      <span className="contact-link-label">{label}</span>
                      <span className="contact-link-value">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <p className="contact-form-title">
              <FaWhatsapp aria-hidden="true" /> Fale comigo no WhatsApp
            </p>
            <label htmlFor="contact-message" className="contact-label">
              Sua mensagem
            </label>
            <textarea
              id="contact-message"
              className="contact-textarea"
              placeholder="Olá, Daniel! Gostaria de conversar sobre..."
              name="message"
              rows={6}
              maxLength={1000}
              ref={messageRef}
              required
            />
            <button type="submit" className="btn btn-primary">
              Enviar mensagem <FiSend aria-hidden="true" />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
