import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// Track mouse position for button hover spotlight
window.addEventListener('mousemove', (e) => {
  document.querySelectorAll('.btn').forEach((el) => {
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    el.style.setProperty('--x', `${x}%`)
    el.style.setProperty('--y', `${y}%`)
  })
})
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
