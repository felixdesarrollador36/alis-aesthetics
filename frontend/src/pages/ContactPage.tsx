import { useI18n } from '../i18n/I18nProvider'

export function ContactPage() {
  const { locale } = useI18n()

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-4xl">{locale === 'es' ? 'Contacto' : 'Contact'}</h1>
      <div className="mt-8 space-y-3 text-espresso/80">
        <p>1018 W Hillsborough Ave, Tampa, FL 33603</p>
        <p>
          <a className="text-gold hover:underline" href="mailto:Alisaestheticscenter@gmail.com">
            Alisaestheticscenter@gmail.com
          </a>
        </p>
        <p>
          <a className="text-gold hover:underline" href="tel:+18132606055">
            +1 813-260-6055
          </a>
        </p>
        <p>Instagram: @alisaestheticscenter</p>
      </div>
    </div>
  )
}