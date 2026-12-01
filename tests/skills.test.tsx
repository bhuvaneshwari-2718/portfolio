// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, expect, it } from 'vitest'
import { Skills } from '../src/pages'

afterEach(cleanup)
it('deep-links to technology evidence and updates it when selected', () => {
  render(<MemoryRouter initialEntries={['/skills?tech=Flask']}><Skills/></MemoryRouter>)
  expect(screen.getByRole('link',{name:'BENX Solutions LLP'}).getAttribute('href')).toBe('/experience')
  fireEvent.click(screen.getByRole('button',{name:'Spring Boot'}))
  expect(screen.getByRole('button',{name:'Spring Boot'}).getAttribute('aria-pressed')).toBe('true')
  expect(screen.getByRole('link',{name:'Retriova'}).getAttribute('href')).toBe('/projects/retriova')
})
