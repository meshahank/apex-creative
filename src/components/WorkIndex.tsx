"use client";

import { useState } from "react";
import { projects } from "@/lib/content";

export default function WorkIndex() {
  const [active, setActive] = useState(0);

  return (
    <div className="work-index">
      <div className="work-list">
        {projects.map((project, i) => (
          <a
            key={project.slug}
            href={`/work/${project.slug}`}
            className="work-row"
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <span className="work-num mono">{project.index}</span>
            <span className="work-title">{project.title}</span>
            <span className="work-row-img" aria-hidden="true">
              <img src={project.cover} alt="" loading="lazy" />
            </span>
            <span className="work-cat mono">{project.category}</span>
            <span className="work-year mono">{project.year}</span>
            <span className="work-arrow" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>

      <div className="work-preview" aria-hidden="true">
        <div className="work-preview-frame">
          {projects.map((project, i) => (
            <img
              key={project.slug}
              src={project.cover}
              alt=""
              loading={i === 0 ? "eager" : "lazy"}
              className={i === active ? "is-active" : ""}
            />
          ))}
          <div className="work-preview-tag mono">
            {projects[active].category} — {projects[active].year}
          </div>
        </div>
        <p className="work-preview-hint mono">
          <span>({projects[active].index} / 06)</span> View case study ↗
        </p>
      </div>
    </div>
  );
}
