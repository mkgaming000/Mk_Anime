import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './main.css'
import Video from './video.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Video />
  </StrictMode>,
)
