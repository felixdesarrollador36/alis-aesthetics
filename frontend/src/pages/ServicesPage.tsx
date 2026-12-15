import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { pickLocalized, useI18n } from '../i18n/I18nProvider'
import { api } from '../lib/api'

export function ServicesPage() {
  const { locale } = useI18n()
  const [services, setServices] = useState<Record<string, unknown>[]>([])

  useEffect(() => {
    api.get('/services').then((r) => setServices(r.data))
  }, [])

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-display text-4xl font-semibold">{locale === 'es' ? 'Catálogo de servicios' : 'Service catalog'}</h1>
      <p className="mt-3 text-espresso/70">
        {locale === 'es'
          ? 'Entradas iniciales pendientes de aprobación editorial.'
          : 'Initial catalog entries pending editorial approval.'}
      </p>
      <ServicesGrid services={services} locale={locale} />
    </div>
  )
}

function ServicesGrid({ services, locale }: { services: Record<string, unknown>[]; locale: 'en' | 'es' }) {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => (
        <Link
          key={String(s.slug)}
          to={`/checkout/${s.slug}`}
          className="rounded-3xl border border-gold/20 bg-white p-6 shadow-sm transition hover:shadow-lg"
        >
          <h2 className="font-display text-xl">{pickLocalized(locale, 'name_en', 'name_es', s)}</h2>
          <p className="mt-2 text-sm text-espresso/70">{String(s.duration_minutes)} min</p>
          <p className="mt-4 text-2xl font-semibold text-gold">${Number(s.price_regular).toFixed(2)}</p>
        </Link>
      ))}
    </div>
  )
}