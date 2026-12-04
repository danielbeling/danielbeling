import React from "react";
import { FaLock, FaExternalLinkAlt, FaGithub, FaRobot, FaBuilding, FaServer, FaGlobe } from "react-icons/fa";

const CATEGORY_ICONS = {
  "IA & Automação": FaRobot,
  "GovTech & Sistemas": FaBuilding,
  "Infra & DevOps": FaServer,
  "Web & Freelancer": FaGlobe,
};

const ProjectCard = ({ project }) => {
  const CategoryIcon = CATEGORY_ICONS[project.category] || FaGlobe;

  return (
    <article className="projects-skill">
      {project.image ? (
        <img
          src={project.image}
          className="projects-image"
          alt={`Prévia do projeto ${project.title}`}
          loading="lazy"
        />
      ) : (
        <div className="projects-cover">
          <div className="projects-cover-icon">
            <CategoryIcon size={28} />
          </div>
          <span className="projects-cover-category">{project.category}</span>
        </div>
      )}

      <div className="projects-details">
        <div className="projects-tags">
          {project.tags?.map((tag, tagIndex) => (
            <span key={tagIndex} className="projects-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <h3 className="projects-title">{project.title}</h3>
      <p className="projects-date">{project.date}</p>
      <p className="projects-description">{project.description}</p>

      <div className="projects-buttons">
        {project.isPrivate && (
          <span className="projects-private-badge" title="Repositório corporativo privado">
            <FaLock size={11} /> Privado
          </span>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="btn-projects"
          >
            <FaGithub size={14} /> Código
          </a>
        )}
        {project.webapp && (
          <a
            href={project.webapp}
            target="_blank"
            rel="noreferrer"
            className="btn-projects btn-projects-primary"
          >
            <FaExternalLinkAlt size={12} /> Acessar
          </a>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
