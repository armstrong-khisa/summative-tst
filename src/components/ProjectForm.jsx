import React, { useState } from 'react'

// ProjectForm component
// Purpose: collect title, description and tags from the user and call
// `onAdd(project)` where project is a plain object: { title, description, tags[] }.
// Notes for beginners:
// - This component uses local state for form fields so it doesn't force
//   the parent to manage input values.
// - `onAdd` is provided by the parent (App) and will update the shared list.
export default function ProjectForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')

  // When the user submits, build a plain object and pass it to onAdd.
  function handleSubmit(event) {
    // Prevent default form submit behavior (page reload)
    event.preventDefault()

    // Make sure title isn't empty
    const trimmedTitle = title.trim()
    if (!trimmedTitle) return

    // Build a plain project object. Tags are split on commas and trimmed.
    const project = {
      title: trimmedTitle,
      description: description.trim(),
      tags: tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
    }

    // Call the parent's handler to add the project to the list
    onAdd(project)

    // Reset local input state so the form is ready for the next entry
    setTitle('')
    setDescription('')
    setTags('')
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h3>Add Project</h3>

      <label>
        Title
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Project title"
        />
      </label>

      <label>
        Description
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Short description"
        />
      </label>

      <label>
        Tags (comma-separated)
        <input
          value={tags}
          onChange={(event) => setTags(event.target.value)}
          placeholder="eg. branding, web"
        />
      </label>
      <div className="hint">Separate tags with commas (optional)</div>

      <button type="submit" className="btn">Add Project</button>
    </form>
  )
}
