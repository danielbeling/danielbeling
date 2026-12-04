import React, { forwardRef } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiGlobe, FiLock, FiCpu, FiServer } from "react-icons/fi";
import { TbBuildingCommunity } from "react-icons/tb";
import { fadeUp, viewport } from "../../utils/motion";
import { trackPointer } from "../../utils/pointer";

const CATEGORY_ICONS = {
  "IA & Automação": FiCpu,
  "GovTech & Sistemas": TbBuildingCommunity,
  "Infra & DevOps": FiServer,
  "Web & Freelancer": FiGlobe,
};

// forwardRef e necessario para o AnimatePresence com mode="popLayout".
const ProjectCard = forwardRef(({ project }, ref) => {
  const CategoryIcon = CATEGORY_ICONS[project.category] || FiGlobe;

  return (
    <motion.article
      ref={ref}
      layout
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      whileHover={{ y: -6 }}
      className="card project-card"
      onMouseMove={trackPointer}
    >
      <div className="project-cover">
        {project.image ? (
          <img
            src={project.image}
            alt={`Prévia do projeto ${project.title}`}
            loading="lazy"
            width="640"
            height="360"
          />
        ) : (
          <div className="project-cover-placeholder" aria-hidden="true">
            <CategoryIcon />
          </div>
        )}
        <span className="project-category">
          <CategoryIcon aria-hidden="true" />
          {project.category}
        </span>
      </div>

      <div className="project-body">
        <span className="project-date">{project.date}</span>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        <ul className="tag-list">
          {project.tags?.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <footer className="project-footer">
        {project.isPrivate && (
          <span className="project-private" title="Repositório corporativo privado">
            <FiLock aria-hidden="true" /> Repositório privado
          </span>
        )}
        <div className="project-links">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-button"
              aria-label={`Código do projeto ${project.title} no GitHub`}
            >
              <FiGithub aria-hidden="true" />
            </a>
          )}
          {project.webapp && (
            <a
              href={project.webapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              Acessar <FiArrowUpRight aria-hidden="true" />
            </a>
          )}
        </div>
      </footer>
    </motion.article>
  );
});

ProjectCard.displayName = "ProjectCard";

export default ProjectCard;
