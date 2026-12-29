import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Analytics } from '@vercel/analytics/react'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {import.meta.env.PROD && import.meta.env.VITE_LEGAL_PREVIEW !== '1' && import.meta.env.VITE_KEYRING_PREVIEW !== '1' && <Analytics />}
  </StrictMode>,
)
