import React from 'react'
import ProjectCard from './ProjectCard'

// ProjectList component
// Props: `projects` — an array of project objects (may be filtered by search)
// This component maps the array into `ProjectCard` elements
export default function ProjectList({ projects }) {
  if (!projects || projects.length === 0) {
    return <div className="empty">No projects found.</div>
  }

  return (
    <section className="project-list">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
  )
}
