import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { I18nProvider } from './i18n/I18nProvider'
import { setAuthToken } from './lib/api'
import { AppRouter } from './routes/AppRouter'
import './index.css'

function Bootstrap() {
  useEffect(() => {
    const token = localStorage.getItem('alis_admin_token')
    if (token) setAuthToken(token)
  }, [])

  return (
    <I18nProvider>
      <AppRouter />
    </I18nProvider>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Bootstrap />
  </StrictMode>,
)