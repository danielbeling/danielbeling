import React from "react";
import { education } from "../utils/constants";
import SectionHeader from "../ui/SectionHeader";
import Timeline from "../ui/Timeline";

const items = education.map((entry) => ({
  id: entry.id,
  img: entry.img,
  title: entry.degree,
  subtitle: entry.school,
  date: entry.date,
  description: entry.desc,
}));

const Education = () => (
  <section id="education" className="section" aria-labelledby="education-title">
    <div className="container">
      <SectionHeader
        id="education-title"
        eyebrow="Formação"
        title="Formação & Cursos"
        description="Cursos e certificações que formam a base técnica do meu trabalho."
      />
      <Timeline items={items} />
    </div>
  </section>
);

export default Education;
