import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { useI18n } from '../i18n/I18nProvider'
import { api } from '../lib/api'

export function GiftCardsPage() {
  const { t, locale } = useI18n()
  const [result, setResult] = useState<string | null>(null)

  const purchase = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const { data } = await api.post('/gift-cards/purchase', {
      amount: Number(fd.get('amount')),
      purchaser_email: fd.get('email'),
      recipient_name: fd.get('recipient'),
      dedication: fd.get('dedication'),
    })
    setResult(`${data.message} Code: ${data.gift_card.code}`)
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-16">
      <h1 className="font-display text-4xl">{t('gift_title')}</h1>
      <form className="mt-8 space-y-4" onSubmit={purchase}>
        <input name="amount" type="number" min={25} placeholder="Amount (USD)" required className="w-full rounded-2xl border border-gold/20 px-4 py-3" />
        <input name="email" type="email" placeholder="Your email" required className="w-full rounded-2xl border border-gold/20 px-4 py-3" />
        <input name="recipient" placeholder={locale === 'es' ? 'Nombre del destinatario' : 'Recipient name'} className="w-full rounded-2xl border border-gold/20 px-4 py-3" />
        <textarea name="dedication" placeholder={locale === 'es' ? 'Dedicatoria' : 'Dedication'} className="w-full rounded-2xl border border-gold/20 px-4 py-3" />
        <Button type="submit" className="w-full">{locale === 'es' ? 'Continuar al pago' : 'Continue to payment'}</Button>
      </form>
      {result ? <p className="mt-4 text-sm text-gold">{result}</p> : null}
    </div>
  )
}