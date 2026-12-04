import React from "react";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { SiN8N, SiReact } from "react-icons/si";
import { TbRobot } from "react-icons/tb";
import { Bio, projects, skills } from "../utils/constants";
import { fadeUp, stagger } from "../utils/motion";
import SocialLinks from "../ui/SocialLinks";
import HeroImg from "../../img/image.jpeg";
import "./styles/hero.css";

const techCount = skills.reduce((total, group) => total + group.skills.length, 0);

const stats = [
  { value: `${new Date().getFullYear() - Bio.careerStartYear}+`, label: "anos desenvolvendo" },
  { value: `${projects.length}+`, label: "projetos no portfólio" },
  { value: `${techCount}+`, label: "tecnologias" },
];

const floatingChips = [
  { label: "n8n", icon: SiN8N, color: "#EA4B71" },
  { label: "IA aplicada", icon: TbRobot, color: "#a78bfa" },
  { label: "React", icon: SiReact, color: "#61DAFB" },
];

const Hero = () => (
  <section id="about" className="hero" aria-label="Apresentação">
    <div className="hero-bg" aria-hidden="true">
      <span className="hero-orb hero-orb-1" />
      <span className="hero-orb hero-orb-2" />
      <span className="hero-orb hero-orb-3" />
      <div className="hero-grid" />
    </div>

    <div className="container hero-inner">
      <motion.div
        className="hero-content"
        variants={stagger(0.12, 0.15)}
        initial="hidden"
        animate="visible"
      >
        <motion.span variants={fadeUp} className="hero-badge">
          <span className="hero-badge-dot" />
          IA • Automação com n8n • GovTech
        </motion.span>

        <motion.h1 variants={fadeUp} className="hero-title">
          Olá, eu sou
          <span className="text-gradient">{Bio.name}</span>
        </motion.h1>

        <motion.div variants={fadeUp} className="hero-roles">
          <span>Atuo como</span>
          <span className="hero-typewriter">
            <Typewriter options={{ strings: Bio.roles, autoStart: true, loop: true }} />
          </span>
        </motion.div>

        <motion.p variants={fadeUp} className="hero-desc">
          {Bio.description}
        </motion.p>

        <motion.div variants={fadeUp} className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            Ver projetos <FiArrowRight aria-hidden="true" />
          </a>
          <a href="/danielbeling.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <FiDownload aria-hidden="true" /> Baixar CV
          </a>
          <SocialLinks />
        </motion.div>

        <motion.dl variants={fadeUp} className="hero-stats">
          {stats.map((stat) => (
            <div key={stat.label} className="hero-stat">
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero-photo-ring">
          <img
            src={HeroImg}
            alt="Daniel Beling, Desenvolvedor Fullstack especialista em IA e automação"
            className="hero-photo"
            width="420"
            height="420"
            fetchpriority="high"
          />
        </div>
        {floatingChips.map(({ label, icon: Icon, color }, index) => (
          <span key={label} className={`hero-chip hero-chip-${index + 1}`} aria-hidden="true">
            <Icon style={{ color }} />
            {label}
          </span>
        ))}
      </motion.div>
    </div>

    <a href="#skills" className="hero-scroll" aria-label="Rolar para a seção de habilidades">
      <span />
    </a>
  </section>
);

export default Hero;
