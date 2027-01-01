import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'

import SmoothScroll from './components/SmoothScroll/SmoothScroll'
import App from './App'
import './index.css'

// Preview builds (VITE_PREVIEW=1) are served from a sub-path, so they route on the URL hash
const Router = import.meta.env.VITE_PREVIEW ? HashRouter : BrowserRouter

if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <SmoothScroll>
        <App />
      </SmoothScroll>
    </Router>
  </StrictMode>,
)
