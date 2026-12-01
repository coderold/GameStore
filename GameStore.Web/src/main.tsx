// SUMMARY: Application entry point.
// Mounts the React app into #root, wraps it in StrictMode,
// and imports global styles including Tailwind CSS.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
