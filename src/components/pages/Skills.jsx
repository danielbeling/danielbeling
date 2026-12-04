import React from "react";
import { motion } from "framer-motion";
import { skills } from "../utils/constants";
import { fadeUp, stagger, viewport } from "../utils/motion";
import { trackPointer } from "../utils/pointer";
import SectionHeader from "../ui/SectionHeader";
import "./styles/skills.css";

const Skills = () => (
  <section id="skills" className="section" aria-labelledby="skills-title">
    <div className="container">
      <SectionHeader
        id="skills-title"
        eyebrow="Stack"
        title="Habilidades & Ferramentas"
        description="Tecnologias que utilizo no dia a dia para construir sistemas fullstack, automações com n8n e soluções com Inteligência Artificial."
      />

      <motion.div
        className="skills-grid"
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {skills.map(({ title, description, icon: GroupIcon, featured, skills: items }) => (
          <motion.article
            key={title}
            variants={fadeUp}
            className={`card skills-card ${featured ? "is-featured" : ""}`}
            onMouseMove={trackPointer}
          >
            <div className="skills-card-header">
              <span className="skills-card-icon" aria-hidden="true">
                <GroupIcon />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </div>

            <ul className="skills-list">
              {items.map(({ name, icon: Icon, color }) => (
                <li key={name} className="skill-chip">
                  <Icon style={color ? { color } : undefined} aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Skills;
