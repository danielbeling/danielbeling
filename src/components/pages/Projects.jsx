import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, PROJECT_CATEGORIES } from "../utils/constants";
import SectionHeader from "../ui/SectionHeader";
import Reveal from "../ui/Reveal";
import ProjectCard from "./cards/ProjectCard";
import "./styles/projects.css";

const INITIAL_VISIBLE = 6;
const LOAD_STEP = 6;

const categoryCounts = projects.reduce(
  (counts, project) => ({ ...counts, [project.category]: (counts[project.category] || 0) + 1 }),
  { Todos: projects.length }
);

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const sectionRef = useRef(null);

  const filteredProjects = useMemo(
    () =>
      selectedCategory === "Todos"
        ? projects
        : projects.filter((project) => project.category === selectedCategory),
    [selectedCategory]
  );

  const remaining = filteredProjects.length - visibleCount;

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setVisibleCount(INITIAL_VISIBLE);
  };

  const handleShowLess = () => {
    setVisibleCount(INITIAL_VISIBLE);
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="projects" className="section" ref={sectionRef} aria-labelledby="projects-title">
      <div className="container">
        <SectionHeader
          id="projects-title"
          eyebrow="Portfólio"
          title="Projetos em Destaque"
          description="Sistemas corporativos, soluções GovTech, automações com IA/n8n e projetos web desenvolvidos ao longo da minha trajetória."
        />

        <Reveal className="projects-filters" role="tablist" aria-label="Filtrar projetos por categoria">
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`projects-filter ${isActive ? "is-active" : ""}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="filter-pill"
                    className="filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {category}
                <span className="projects-filter-count">{categoryCounts[category] || 0}</span>
              </button>
            );
          })}
        </Reveal>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.slice(0, visibleCount).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="projects-actions">
          {remaining > 0 && (
            <>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setVisibleCount((count) => count + LOAD_STEP)}
              >
                Mostrar mais ({remaining} restantes)
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setVisibleCount(filteredProjects.length)}
              >
                Ver todos ({filteredProjects.length})
              </button>
            </>
          )}
          {remaining <= 0 && filteredProjects.length > INITIAL_VISIBLE && (
            <button type="button" className="btn btn-ghost" onClick={handleShowLess}>
              Mostrar menos
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
