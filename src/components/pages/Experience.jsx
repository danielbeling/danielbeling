import React from "react";
import { experiences } from "../utils/constants";
import SectionHeader from "../ui/SectionHeader";
import Timeline from "../ui/Timeline";

const items = experiences.map((experience) => ({
  id: experience.id,
  img: experience.img,
  title: experience.role,
  subtitle: experience.company,
  date: experience.date,
  description: experience.desc,
  tags: experience.skills,
}));

const Experience = () => (
  <section id="experience" className="section" aria-labelledby="experience-title">
    <div className="container">
      <SectionHeader
        id="experience-title"
        eyebrow="Carreira"
        title="Experiência Profissional"
        description="Minha trajetória construindo sistemas corporativos, soluções GovTech e automações inteligentes."
      />
      <Timeline items={items} />
    </div>
  </section>
);

export default Experience;
