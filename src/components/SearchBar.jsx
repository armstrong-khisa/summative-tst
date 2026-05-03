import React from 'react'

// SearchBar component
// Props:
// - value: the current search string
// - onChange: function(newValue) called when the input changes
// This component is intentionally simple so beginners can trace value -> App
export default function SearchBar({ value, onChange }) {
  return (
    <div className="searchbar">
      <input
        aria-label="Search projects"
        placeholder="Search Projects"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}
