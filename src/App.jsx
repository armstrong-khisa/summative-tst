import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import ProjectList from './components/ProjectList'
import ProjectForm from './components/ProjectForm'

const sampleProjects = [
  {
    id: 1,
    title: 'Brand Refresh — Aurora Studio',
    description: 'A modern visual identity and website for a creative studio.',
    tags: ['branding', 'web'],
  },
  {
    id: 2,
    title: 'Campaign: Green Horizons',
    description: 'Multi-channel campaign for an environmental nonprofit.',
    tags: ['campaign', 'design'],
  },
]

// App component — root of the application
// Responsibilities:
// - hold shared state (projects, searchQuery, theme)
// - persist projects and theme to localStorage
// - pass props and callbacks to child components
function App() {
  // projects: the array of project objects shown in the app
  const [projects, setProjects] = useState(() => {
    // Try to load saved projects from localStorage, otherwise start with samples
    try {
      const raw = localStorage.getItem('projects')
      return raw ? JSON.parse(raw) : sampleProjects
    } catch (error) {
      // Keep a helpful message for debugging if localStorage parsing fails.
      // Using `error` is clearer than a short variable like `e` and is
      // easier for beginners to read and explain.
      console.error('Failed to load saved projects from localStorage:', error)
      return sampleProjects
    }
  })

  // searchQuery: search text used to filter the project list
  const [searchQuery, setSearchQuery] = useState('')

  // theme: 'light' or 'dark' to toggle UI theme
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'light'
    } catch (error) {
      return 'light'
    }
  })

  // keep a simple persistence so added projects stay after reload
  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projects))
  }, [projects])

  // Apply theme class to document for CSS to pick up
  useEffect(() => {
    try {
      document.documentElement.classList.toggle('theme-dark', theme === 'dark')
      localStorage.setItem('theme', theme)
    } catch (error) {
      // ignore in environments without DOM access
    }
  }, [theme])

  // addProject receives a plain object from the form and prepends it
  function addProject(project) {
    setProjects((previousProjects) => [{ id: Date.now(), ...project }, ...previousProjects])
  }

  function toggleTheme() {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  // Basic search filter: title, description, or tags
  const filtered = projects.filter((project) => {
    const normalizedSearch = searchQuery.toLowerCase()
    return (
      project.title.toLowerCase().includes(normalizedSearch) ||
      project.description.toLowerCase().includes(normalizedSearch) ||
      (project.tags || []).join(' ').toLowerCase().includes(normalizedSearch)
    )
  })

  // Layout: single column to match the provided mockup. The form sits
  // above the search box and the list below — easy to explain for beginners.
  return (
    <div className="app-root">
      <Header />

      <main className="container">
        <section className="panel">
          <ProjectForm onAdd={addProject} />
        </section>

        <section className="panel">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <div className="theme-row">
            <button className="btn theme-btn" onClick={toggleTheme}>
              Toggle {theme === 'light' ? 'Dark' : 'Light'} Mode
            </button>
          </div>
          <ProjectList projects={filtered} />
        </section>
      </main>

      <footer className="footer">© Creative Agency — Portfolio Showcase</footer>
    </div>
  )
}

export default App
