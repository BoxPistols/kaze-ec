import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import { App } from '@/App'
import { ColorModeProvider } from '@/theme/ColorModeContext'
import '@/index.css'

const container = document.getElementById('root')
/** React Router v7 の挙動を先取りする（未指定だと開発時に警告が出続ける） */
const ROUTER_FUTURE = { v7_startTransition: true, v7_relativeSplatPath: true }

if (!container) throw new Error('root element not found')

createRoot(container).render(
  <StrictMode>
    <ColorModeProvider>
      <BrowserRouter future={ROUTER_FUTURE}>
        <App />
      </BrowserRouter>
    </ColorModeProvider>
  </StrictMode>
)
