import { useI18n } from '../../i18n/I18nProvider'

export function Footer() {
  const { t } = useI18n()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gold/20 bg-cream/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-espresso/80 md:flex-row md:items-center md:justify-between">
        <p>© {year} Alis Aesthetics Center. {t('footer_rights')}</p>
        <p>
          1018 W Hillsborough Ave, Tampa, FL ·{' '}
          <a href="tel:+18132606055" className="text-gold hover:underline">
            +1 813-260-6055
          </a>
        </p>
      </div>
    </footer>
  )
}