import React from 'react'

// ProjectCard component
// Props: `project` — a single project object
// Renders a left placeholder thumbnail, title, description and tags.
// Keep markup simple so beginners can style and extend it easily.
export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="thumb" aria-hidden>✕</div>
      <div className="project-body">
        <h4 className="project-title">{project.title}</h4>
        <p className="project-desc">{project.description}</p>
        {project.tags && project.tags.length > 0 && (
          <div className="tags">
            {project.tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
