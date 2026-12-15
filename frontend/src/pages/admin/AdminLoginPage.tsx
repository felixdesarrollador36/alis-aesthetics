import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { useI18n } from '../../i18n/I18nProvider'
import { api, setAuthToken } from '../../lib/api'

export function AdminLoginPage() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    const fd = new FormData(e.currentTarget)
    try {
      const { data } = await api.post('/admin/login', {
        email: fd.get('email'),
        password: fd.get('password'),
      })
      localStorage.setItem('alis_admin_token', data.token)
      setAuthToken(data.token)
      navigate('/admin')
    } catch {
      setError('Invalid credentials')
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4">
      <h1 className="font-display text-3xl">{t('admin_login')}</h1>
      <form className="mt-8 space-y-4" onSubmit={onSubmit}>
        <input name="email" type="email" required placeholder="admin@alisaestheticscenter.com" className="w-full rounded-2xl border border-gold/20 px-4 py-3" />
        <input name="password" type="password" required placeholder="••••••••" className="w-full rounded-2xl border border-gold/20 px-4 py-3" />
        <Button type="submit" className="w-full">{t('admin_login')}</Button>
        {error ? <p className="text-sm text-red-600">{error}</p> : null}
      </form>
    </div>
  )
}