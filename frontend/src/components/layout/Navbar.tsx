import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useI18n } from '../../i18n/I18nProvider'
import { Button } from '../ui/Button'

const links = [
  { to: '/', key: 'nav_home' as const },
  { to: '/services', key: 'nav_services' as const },
  { to: '/#promotions', key: 'nav_promotions' as const },
  { to: '/#about', key: 'nav_about' as const },
  { to: '/gift-cards', key: 'nav_gift' as const },
  { to: '/contact', key: 'nav_contact' as const },
]

export function Navbar() {
  const { t, locale, setLocale } = useI18n()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-gold/15 bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.svg" alt="Alis Aesthetics Center" className="h-10 w-auto" />
          <span className="font-display hidden text-lg font-semibold sm:block">Alis Aesthetics</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium transition hover:text-gold ${isActive ? 'text-gold' : 'text-espresso/80'}`
              }
            >
              {t(l.key)}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="rounded-full border border-gold/30 p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setLocale('en')}
              className={`rounded-full px-2 py-1 ${locale === 'en' ? 'gold-gradient' : ''}`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale('es')}
              className={`rounded-full px-2 py-1 ${locale === 'es' ? 'gold-gradient' : ''}`}
            >
              ES
            </button>
          </div>
          <Link to="/checkout/euro-facial">
            <Button>{t('nav_book')}</Button>
          </Link>
        </div>

        <button type="button" className="lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-gold/15 bg-ivory px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-sm font-medium">
                {t(l.key)}
              </Link>
            ))}
            <Link to="/checkout/euro-facial" onClick={() => setOpen(false)}>
              <Button className="w-full">{t('nav_book')}</Button>
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  )
}