import React, { useState, useRef, useMemo } from "react";
import { projects, PROJECT_CATEGORIES } from "../utils/constants";
import ProjectCard from "./cards/ProjectCard";
import "./styles/global.css";
import "./styles/projects.css";

const INITIAL_VISIBLE = 6;
const LOAD_STEP = 6;

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [visibleProjects, setVisibleProjects] = useState(INITIAL_VISIBLE);
  const titleRef = useRef(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "Todos") return projects;
    return projects.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts = { Todos: projects.length };
    projects.forEach((project) => {
      counts[project.category] = (counts[project.category] || 0) + 1;
    });
    return counts;
  }, []);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setVisibleProjects(INITIAL_VISIBLE);
  };

  const handleShowMore = () => {
    setVisibleProjects((prev) =>
      Math.min(prev + LOAD_STEP, filteredProjects.length)
    );
  };

  const handleShowAll = () => {
    setVisibleProjects(filteredProjects.length);
  };

  const handleShowLess = () => {
    setVisibleProjects(INITIAL_VISIBLE);
    if (titleRef.current) {
      titleRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="projects" className="skills-container" ref={titleRef} aria-label="Projetos">
      <div className="skills-wrapper">
        <h2 className="skills-title" style={{ marginTop: "80px" }}>
          Projetos
        </h2>
        <p className="skills-desc" style={{ marginBottom: "28px" }}>
          Sistemas corporativos, soluções GovTech, automações com IA/n8n e projetos web desenvolvidos recentemente e ao longo da minha trajetória.
        </p>

        <div className="projects-filters" role="tablist" aria-label="Filtrar projetos por categoria">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => handleCategoryChange(category)}
              className={`projects-filter-btn ${
                selectedCategory === category ? "active" : ""
              }`}
            >
              {category}
              <span className="projects-filter-count">
                {categoryCounts[category] || 0}
              </span>
            </button>
          ))}
        </div>

        <div className="skills-skills-container">
          {filteredProjects.slice(0, visibleProjects).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="projects-pagination-actions">
          {visibleProjects < filteredProjects.length && (
            <>
              <button type="button" onClick={handleShowMore} className="btn-load-more">
                Mostrar mais ({filteredProjects.length - visibleProjects} restantes)
              </button>
              <button type="button" onClick={handleShowAll} className="btn-load-more btn-load-all">
                Ver todos ({filteredProjects.length})
              </button>
            </>
          )}
          {visibleProjects >= filteredProjects.length &&
            filteredProjects.length > INITIAL_VISIBLE && (
              <button type="button" onClick={handleShowLess} className="btn-load-more">
                Mostrar menos
              </button>
            )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
