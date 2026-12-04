import React from "react";
import { Bio } from "../utils/constants";
import HeroImg from "../../img/image.jpeg";
import Typewriter from "typewriter-effect";
import { motion } from "framer-motion";
import { headContainerAnimation } from "../utils/motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import "./styles/global.css";

const Hero = () => {
  return (
    <section id="about" className="home-about" aria-label="Sobre Daniel Beling">
      <div className="home-hero-container">
        <motion.div {...headContainerAnimation}>
          <div className="home-hero-inner-container">
            <div className="home-hero-left-container">
              <div className="home-badge">
                Fullstack • IA &amp; Automação (n8n) • GovTech
              </div>
              <motion.div>
                <h1 className="home-title">
                  Olá, eu sou
                  <br /> {Bio.name}
                </h1>
                <div className="home-text-loop">
                  <span>Atuo como</span>
                  <div className="home-span">
                    <Typewriter
                      options={{
                        strings: Bio.roles,
                        autoStart: true,
                        loop: true,
                      }}
                    />
                  </div>
                </div>
              </motion.div>
              <p className="home-sub-title">{Bio.description}</p>
              <div className="home-actions">
                <a
                  href={Bio.resume}
                  target="_blank"
                  className="home-resume-button"
                  rel="noreferrer"
                >
                  Contato
                </a>
                <a
                  href="/danielbeling.pdf"
                  target="_blank"
                  className="home-cv-button"
                  rel="noreferrer"
                >
                  CV
                </a>
                <a
                  href={Bio.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub de Daniel Beling"
                  className="home-social-link"
                >
                  <FaGithub size={22} />
                </a>
                <a
                  href={Bio.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn de Daniel Beling"
                  className="home-social-link"
                >
                  <FaLinkedin size={22} />
                </a>
              </div>
            </div>

            <div className="home-hero-right-container">
              <img
                src={HeroImg}
                alt="Foto de perfil de Daniel Beling, Desenvolvedor Fullstack"
                className="home-img"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
