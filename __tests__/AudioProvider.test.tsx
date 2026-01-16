import React from 'react'
import { render, screen } from '@testing-library/react'
import AudioProvider from '../src/components/Audio/AudioProvider'
import AudioPlayer from '../src/components/UI/AudioPlayer'

test('AudioProvider renders AudioPlayer buttons', ()=>{
  render(<AudioProvider><AudioPlayer /></AudioProvider>)
  expect(screen.getByText('▶︎')).toBeTruthy()
  expect(screen.getByText('⏸')).toBeTruthy()
})
