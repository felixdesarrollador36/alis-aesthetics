import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useParams, useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import { Button } from '../components/ui/Button'
import { pickLocalized, useI18n } from '../i18n/I18nProvider'
import { api } from '../lib/api'

const schema = z.object({
  first_name: z.string().min(2),
  last_name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  date: z.string().min(1),
  time: z.string().min(1),
  payment_method: z.enum(['zelle', 'cash_app', 'cash']),
  coupon_code: z.string().optional(),
  marketing_opt_in: z.boolean().optional(),
})

type FormData = z.infer<typeof schema>

export function CheckoutPage() {
  const { slug = '' } = useParams()
  const [searchParams] = useSearchParams()
  const { t, locale } = useI18n()
  const [service, setService] = useState<Record<string, unknown> | null>(null)
  const [slots, setSlots] = useState<string[]>([])
  const [subtotal, setSubtotal] = useState(0)
  const [discount, setDiscount] = useState(0)
  const [message, setMessage] = useState<string | null>(null)

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { payment_method: 'zelle', marketing_opt_in: false },
  })

  const watchDate = form.watch('date')

  useEffect(() => {
    if (slug === 'gift-card') return
    api.get(`/services/${slug}`).then((r) => {
      setService(r.data)
      const price = Number(r.data.price_promo ?? r.data.price_regular)
      setSubtotal(price)
    })
  }, [slug])

  useEffect(() => {
    if (!service || !watchDate || slug === 'gift-card') return
    api
      .get('/availability', { params: { service_slug: slug, date: watchDate } })
      .then((r) => setSlots(r.data.slots ?? []))
      .catch(() => setSlots([]))
  }, [service, watchDate, slug])

  const total = useMemo(() => Math.max(0, subtotal - discount), [subtotal, discount])

  const applyCoupon = async () => {
    const code = form.getValues('coupon_code')
    if (!code) return
    try {
      const { data } = await api.post('/coupons/validate', { code, subtotal })
      if (data.valid) {
        setDiscount(Number(data.discount))
      }
    } catch {
      setDiscount(0)
      setMessage('Invalid coupon')
    }
  }

  const onSubmit = form.handleSubmit(async (values) => {
    setMessage(null)
    try {
      const { data } = await api.post('/appointments', {
        service_slug: slug,
        ...values,
        locale,
        utm_source: searchParams.get('utm_source'),
        utm_medium: searchParams.get('utm_medium'),
        utm_campaign: searchParams.get('utm_campaign'),
      })
      setMessage(data.message)
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } }
      setMessage(err.response?.data?.message ?? 'Could not complete booking')
    }
  })

  if (slug === 'gift-card') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="font-display text-4xl">{t('gift_title')}</h1>
        <p className="mt-4 text-espresso/75">Gift card checkout module — purchase flow connects to `/api/v1/gift-cards/purchase`.</p>
      </div>
    )
  }

  if (!service) {
    return <div className="p-16 text-center">Loading…</div>
  }

  const name = pickLocalized(locale, 'name_en', 'name_es', service)

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1.2fr_0.8fr]">
      <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}>
        <img
          src="https://images.unsplash.com/photo-1616394584738-fc6e612e2a56?auto=format&fit=crop&w=1200&q=80"
          alt=""
          className="h-64 w-full rounded-3xl object-cover shadow-lg"
        />
        <h1 className="font-display mt-8 text-4xl font-semibold">{name}</h1>
        <p className="mt-4 text-espresso/80">{pickLocalized(locale, 'description_en', 'description_es', service)}</p>
        <p className="mt-6 text-sm text-espresso/60">
          {locale === 'es' ? 'Con Alissa Aquino, Florida Full Specialist.' : 'With Alissa Aquino, Florida Full Specialist.'}
        </p>
      </motion.div>

      <div className="space-y-6">
        <div className="sticky top-24 rounded-3xl border border-gold/25 bg-white p-6 shadow-xl">
          <h2 className="font-display text-2xl">{t('checkout_summary')}</h2>
          <div className="mt-4 flex justify-between text-sm">
            <span>{name}</span>
            <span className="font-semibold">${subtotal.toFixed(2)}</span>
          </div>
          {discount > 0 ? (
            <div className="mt-2 flex justify-between text-sm text-gold">
              <span>Discount</span>
              <span>-${discount.toFixed(2)}</span>
            </div>
          ) : null}
          <motion.p className="mt-4 text-3xl font-semibold" layout key={total}>
            ${total.toFixed(2)}
          </motion.p>

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-espresso/60">{t('checkout_contact')}</h3>
            <CardInput placeholder="First name" {...form.register('first_name')} />
            <CardInput placeholder="Last name" {...form.register('last_name')} />
            <CardInput placeholder="Email" type="email" {...form.register('email')} />
            <CardInput placeholder="Phone" {...form.register('phone')} />

            <div className="grid grid-cols-2 gap-3">
              <CardInput type="date" {...form.register('date')} />
              <select className="rounded-2xl border border-gold/20 bg-ivory px-4 py-3 text-sm" {...form.register('time')}>
                <option value="">Time</option>
                {slots.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <h3 className="text-sm font-semibold uppercase tracking-wide text-espresso/60">{t('checkout_payment')}</h3>
            <select className="w-full rounded-2xl border border-gold/20 bg-ivory px-4 py-3 text-sm" {...form.register('payment_method')}>
              <option value="zelle">Zelle</option>
              <option value="cash_app">Cash App</option>
              <option value="cash">Cash</option>
            </select>

            <div className="flex gap-2">
              <CardInput placeholder={t('checkout_discount')} {...form.register('coupon_code')} />
              <Button type="button" variant="outline" onClick={applyCoupon}>
                OK
              </Button>
            </div>

            <label className="flex items-center gap-2 text-xs text-espresso/70">
              <input type="checkbox" {...form.register('marketing_opt_in')} />
              {locale === 'es' ? 'Acepto comunicaciones promocionales (opcional)' : 'I agree to promotional communications (optional)'}
            </label>

            <Button type="submit" className="w-full">
              {t('checkout_confirm')} · ${total.toFixed(2)}
            </Button>
            {message ? <p className="text-center text-sm text-gold">{message}</p> : null}
          </form>
        </div>
      </div>
    </div>
  )
}

function CardInput({ className = '', ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full rounded-2xl border border-gold/20 bg-ivory px-4 py-3 text-sm outline-none ring-gold/30 focus:ring ${className}`}
      {...props}
    />
  )
}