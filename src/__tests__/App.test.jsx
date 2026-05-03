import { describe, it, expect } from 'vitest'
import { render, fireEvent, screen } from '@testing-library/react'
import App from '../App'

describe('Portfolio App', () => {
  it('renders header and sample projects', () => {
    render(<App />)
    expect(screen.getByText(/Creative Agency/)).toBeTruthy()
    expect(screen.getByText(/Brand Refresh/)).toBeTruthy()
  })

  it('can add a project and find it with search', async () => {
    render(<App />)
    const titleInput = screen.getByPlaceholderText('Project title')
    const descInput = screen.getByPlaceholderText('Short description')
    const tagsInput = screen.getByPlaceholderText('branding, web')
    const addBtn = screen.getByText('Add Project')

    fireEvent.change(titleInput, { target: { value: 'Test Project' } })
    fireEvent.change(descInput, { target: { value: 'Testing add and search' } })
    fireEvent.change(tagsInput, { target: { value: 'test, demo' } })
    fireEvent.click(addBtn)

    // New project should appear
    expect(await screen.findByText('Test Project')).toBeTruthy()

    // Search for it
    const search = screen.getByPlaceholderText('Search Projects')
    fireEvent.change(search, { target: { value: 'Test Project' } })
    expect(screen.getByText('Test Project')).toBeTruthy()
  })
})
