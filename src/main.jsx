
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import './css/style.css'
import './css/index.css'
import './css/dejavnost.css'
import './css/informacije.css'
import './css/kontakt.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
