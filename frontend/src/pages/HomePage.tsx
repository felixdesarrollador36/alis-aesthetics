import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { pickLocalized, useI18n } from '../i18n/I18nProvider'
import { api } from '../lib/api'

type Service = {
  slug: string
  name_en: string
  name_es: string
  price_regular: string
  duration_minutes: number
}

type Category = {
  slug: string
  name_en: string
  name_es: string
  description_en?: string
  description_es?: string
}

const values = [
  { en: 'Hygiene', es: 'Higiene' },
  { en: 'Empathy', es: 'Empatía' },
  { en: 'Transparency', es: 'Transparencia' },
  { en: 'Personalized care', es: 'Atención personalizada' },
  { en: 'Wellness', es: 'Bienestar' },
  { en: 'Trust', es: 'Confianza' },
]

const categoryVisuals: Record<string, string> = {
  'facial-treatments': 'https://images.unsplash.com/photo-1616394584738-fc6e612e2a56?auto=format&fit=crop&w=900&q=80',
  'body-treatments': 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80',
  'waxing-brow': 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80',
  complementary: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
}

export function HomePage() {
  const { t, locale } = useI18n()
  const [services, setServices] = useState<Service[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [faqs, setFaqs] = useState<{ question_en: string; question_es: string; answer_en: string; answer_es: string }[]>([])

  useEffect(() => {
    api.get('/services').then((r) => setServices(r.data.slice(0, 6))).catch(() => setServices([]))
    api.get('/categories').then((r) => setCategories(r.data)).catch(() => setCategories([]))
    api.get('/business').then((r) => setFaqs(r.data.faqs ?? [])).catch(() => setFaqs([]))
  }, [])

  return (
    <div>
      <section className="relative overflow-hidden">
        <motion.img
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2 }}
          src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1800&q=80"
          alt="Facial treatment"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-espresso/55" />
        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-center px-4 py-24 text-ivory">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-3 text-sm uppercase tracking-[0.3em] text-gold-light">
            Tampa, Florida
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            {t('hero_title')}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 max-w-2xl text-lg text-ivory/90">
            {t('hero_subtitle')}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-8 flex flex-wrap gap-4">
            <Link to="/checkout/euro-facial">
              <Button>{t('hero_cta_book')}</Button>
            </Link>
            <Link to="/services">
              <Button variant="outline" className="border-ivory/40 text-ivory hover:bg-ivory/10">
                {t('hero_cta_explore')}
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="font-display text-center text-3xl font-semibold">{t('categories_title')}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <motion.article
              key={cat.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="overflow-hidden rounded-3xl border border-gold/20 bg-white shadow-lg shadow-gold/5"
            >
              <img src={categoryVisuals[cat.slug]} alt="" className="h-40 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-display text-xl">{pickLocalized(locale, 'name_en', 'name_es', cat)}</h3>
                <p className="mt-2 text-sm text-espresso/75 line-clamp-3">
                  {pickLocalized(locale, 'description_en', 'description_es', cat) || '—'}
                </p>
                <Link to="/services" className="mt-4 inline-flex text-sm font-semibold text-gold hover:underline">
                  {locale === 'es' ? 'Ver servicios' : 'View services'}
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="about" className="bg-cream/50 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 md:items-center">
          <img
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=80"
            alt="Alissa Aquino — placeholder"
            className="rounded-3xl object-cover shadow-xl"
          />
          <div>
            <h2 className="font-display text-3xl font-semibold">{t('about_title')}</h2>
            <p className="mt-4 text-espresso/80 leading-relaxed">{t('about_intro')}</p>
            <h3 className="mt-8 font-display text-xl">{t('values_title')}</h3>
            <ul className="mt-4 grid grid-cols-2 gap-3 text-sm">
              {values.map((v) => (
                <li key={v.en} className="flex items-center gap-2 rounded-full bg-ivory px-3 py-2 shadow-sm">
                  <Sparkles className="h-4 w-4 text-gold" />
                  {locale === 'es' ? v.es : v.en}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="font-display text-3xl font-semibold">{t('featured_title')}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {services.map((s) => (
            <Link key={s.slug} to={`/checkout/${s.slug}`} className="rounded-3xl border border-gold/20 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
              <h3 className="font-display text-xl">{pickLocalized(locale, 'name_en', 'name_es', s)}</h3>
              <p className="mt-2 text-sm text-espresso/70">{s.duration_minutes} min</p>
              <p className="mt-4 text-2xl font-semibold text-gold">${Number(s.price_regular).toFixed(2)}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="promotions" className="bg-espresso py-16 text-ivory">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-display text-3xl">{t('promotions_title')}</h2>
          <p className="mt-4 text-ivory/80">{t('promotions_empty')}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <Link to="/gift-cards" className="rounded-3xl gold-gradient p-8 shadow-lg">
            <h2 className="font-display text-2xl font-semibold">{t('gift_title')}</h2>
            <p className="mt-3 text-sm text-espresso/80">
              {locale === 'es' ? 'Sorprende con un certificado digital personalizado.' : 'Surprise someone with a personalized digital certificate.'}
            </p>
          </Link>
          <div className="rounded-3xl border border-gold/25 bg-white p-8">
            <h2 className="font-display text-2xl">{t('testimonials_title')}</h2>
            <p className="mt-3 text-sm text-espresso/70">{t('testimonials_empty')}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl">{t('faq_title')}</h2>
        <motion.div layout className="mt-6 space-y-3">
          {faqs.map((faq) => (
            <details key={pickLocalized(locale, 'question_en', 'question_es', faq)} className="rounded-2xl border border-gold/20 bg-white p-4">
              <summary className="cursor-pointer font-medium">{pickLocalized(locale, 'question_en', 'question_es', faq)}</summary>
              <p className="mt-2 text-sm text-espresso/75">{pickLocalized(locale, 'answer_en', 'answer_es', faq)}</p>
            </details>
          ))}
        </motion.div>
      </section>

      <section className="bg-cream/40 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-display text-3xl">{t('location_title')}</h2>
          <p className="mt-2 text-espresso/80">1018 W Hillsborough Ave, Tampa, FL 33603 — Inside Hair Bar Experts</p>
          <div className="mt-6 overflow-hidden rounded-3xl border border-gold/20 shadow-lg">
            <iframe
              title="Google Maps"
              className="h-80 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3526.2!2d-82.48!3d27.96!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDU3JzM2LjAiTiA4MsKwMjgnNDguMCJX!5e0!3m2!1sen!2sus!4v1"
            />
          </div>
        </div>
      </section>
    </div>
  )
}