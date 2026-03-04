// Part 1: Setup and Folder Architecture - Clean up default Vite boilerplate
// Part 4: Ensure CSS is Imported - Import Tailwind directives
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
