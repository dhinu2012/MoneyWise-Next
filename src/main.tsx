import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppShell } from './app/AppShell'
import './styles/app.css'
import './styles/tracker.css'

const root = document.getElementById('root')
if (!root) throw new Error('MoneyWise could not find the application root.')

createRoot(root).render(
  <StrictMode>
    <AppShell />
  </StrictMode>,
)
import './styles/decision.css'
import './styles/tools.css'
import './styles/student.css'
import './styles/m82-pages.css'
import './styles/m83-craft.css'
