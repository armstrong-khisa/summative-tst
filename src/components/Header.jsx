import React from 'react'

// Header component
// Purpose: display the app title and a short subtitle. No props needed.
// Beginners: this is a presentational component — it just returns JSX.
export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <div>
          <h1 className="site-title">Personal Project Showcase App</h1>
          <p className="site-sub">Add projects below and search your portfolio</p>
        </div>
      </div>
    </header>
  )
}
