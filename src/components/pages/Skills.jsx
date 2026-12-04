import React from "react";
import { skills } from "../utils/constants";
import "./styles/global.css";

const Skills = () => {
  return (
    <section id="skills" className="skills-container" aria-label="Habilidades Técnicas">
      <div className="skills-wrapper">
        <h2 className="skills-title">Habilidades</h2>
        <p className="skills-desc" style={{ marginBottom: "40px" }}>
          Tecnologias, frameworks e ferramentas que utilizo no dia a dia para construir sistemas fullstack, automações com n8n e soluções com Inteligência Artificial.
        </p>

        <div className="skills-skills-container">
          {skills.map((skill, index) => (
            <div key={skill.title || index}>
              <div className="skills-skill">
                <h3 className="skills-skill-title">{skill.title}</h3>
                <div className="skills-skill-list">
                  {skill.skills.map((item, indexX) => (
                    <div className="skills-skill-item" key={item.name || indexX}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="skills-skill-image"
                        loading="lazy"
                      />
                      <span>{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
