# Creative Agency — Portfolio Showcase

This is a simple React single-page application that showcases projects, allows adding new projects, and searching/filtering. It was built as a beginner-friendly demo for a summative lab.

Features
- Landing page with project list
- Add new projects via a simple form (stored to `localStorage`)
- Search to filter projects by title, description, or tags
- Responsive single-column layout inspired by the provided mockup
- Light and Dark theme toggle (persists choice to `localStorage`)

Quick start

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the app in your browser (usually http://localhost:5173)

Running tests

The project contains basic tests using Vitest and React Testing Library.

```bash
npm test
```

If tests fail locally, run `npm install` first to ensure dev dependencies are present.

Beginner walkthrough

- `src/App.jsx`: Root component. Holds application state (`projects`, `searchQuery`, `theme`) and passes props/callbacks to children.
- `src/components/ProjectForm.jsx`: Controlled form component. On submit it calls `onAdd(project)` with a plain object.
- `src/components/SearchBar.jsx`: Simple input that lifts its value up via `onChange`.
- `src/components/ProjectList.jsx`: Maps `projects` → `ProjectCard`.
- `src/components/ProjectCard.jsx`: Renders title, description and tags for a single project.

Screenshots

Add screenshots here after you run the app locally. For example:

- `screenshots/home.png` — landing page with sample projects
- `screenshots/add-project.png` — the add project form filled

Preparing for GitHub

1. Create a new repository on GitHub.
2. From your project folder:

```bash
git init
git add .
git commit -m "Initial portfolio app"
git branch -M main
git remote add origin <your-git-url>
git push -u origin main
```

Pull request / PR text suggestion

Title: "Add personal project showcase app — single-page React portfolio"

Description: "This PR adds a beginner-friendly React SPA for showcasing projects. It includes a form for adding projects, a search feature, responsive styling, and a dark mode toggle. Tests are provided with Vitest and React Testing Library."

