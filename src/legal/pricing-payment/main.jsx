import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import LegalPage from '../LegalPage.jsx'
import en from './copy.en.js'
import vi from './copy.vi.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LegalPage copy={{ vi, en }} />
  </StrictMode>,
)
