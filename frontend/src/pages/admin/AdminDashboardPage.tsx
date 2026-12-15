import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../../i18n/I18nProvider'
import { api } from '../../lib/api'

export function AdminDashboardPage() {
  const { t } = useI18n()
  const [stats, setStats] = useState<Record<string, unknown> | null>(null)

  useEffect(() => {
    api
      .get('/admin/dashboard')
      .then((r) => setStats(r.data))
      .catch(() => setStats(null))
  }, [])

  if (!stats) {
    return (
      <div className="p-16 text-center">
        <p>Sign in required.</p>
        <Link to="/admin/login" className="text-gold underline">
          Login
        </Link>
      </div>
    )
  }

  const revenue = stats.revenue as { today: number; week: number; month: number }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-3xl">{t('admin_dashboard')}</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <StatCard label="Today" value={`$${revenue.today.toFixed(2)}`} />
        <StatCard label="Week" value={`$${revenue.week.toFixed(2)}`} />
        <StatCard label="Month" value={`$${revenue.month.toFixed(2)}`} />
      </div>
      <p className="mt-8 text-sm text-espresso/60">Appointments, payments verification, services, and landing builder modules extend from this dashboard shell.</p>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-gold/20 bg-white p-6 shadow-sm">
      <p className="text-xs uppercase tracking-wide text-espresso/50">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-gold">{value}</p>
    </div>
  )
}
