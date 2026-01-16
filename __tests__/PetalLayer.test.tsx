import React from 'react'
import { render } from '@testing-library/react'
import PetalLayer from '../src/components/Shared/PetalLayer'

test('renders petals without crashing', ()=>{
  const {container} = render(<PetalLayer />)
  expect(container.querySelectorAll('.petal').length).toBeGreaterThan(0)
})
