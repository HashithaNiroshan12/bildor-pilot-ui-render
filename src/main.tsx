import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// PrimeReact base styles — must come before any component imports
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";


import { initTheme } from "@hashithaniroshan12/bildor-pilot-ui";
import './index.css'
import App from './App.tsx'

// Read OS preference or previously saved theme on startup
initTheme();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
