import React from "react";
import Reveal from "./Reveal";
import "./timeline.css";

const Timeline = ({ items }) => (
  <ol className="timeline">
    {items.map((item) => (
      <Reveal as="li" key={item.id} className="timeline-item">
        <span className="timeline-marker" aria-hidden="true">
          {item.img && <img src={item.img} alt="" loading="lazy" width="56" height="56" />}
        </span>
        <article className="card timeline-card">
          <header className="timeline-card-header">
            <div>
              <h3 className="timeline-title">{item.title}</h3>
              <p className="timeline-subtitle">{item.subtitle}</p>
            </div>
            <span className="timeline-date">{item.date}</span>
          </header>
          <p className="timeline-desc">{item.description}</p>
          {item.tags?.length > 0 && (
            <ul className="tag-list">
              {item.tags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </article>
      </Reveal>
    ))}
  </ol>
);

export default Timeline;
