import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)


/*
Level 1 is now complete with all exercises done. You've practiced: useState, useEffect, props, callbacks, derived state, conditional rendering, localStorage, and TypeScript interfaces.
Ready for Level 2 (Tailwind + Radix UI) whenever you are
*/