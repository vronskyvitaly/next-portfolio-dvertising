import { BLOG_ROUTES, ROUTES } from '@/config/routes'

export const navLinks = [
  { label: 'Услуги', href: '/#services' },
  { label: 'Цены', href: ROUTES.prices },
  { label: 'Вопросы', href: '/#faq' },
  { label: 'Блог', href: ROUTES.blog }
]

export const promo = {
  text: 'Консультация бесплатно.',
  extra: 'Домен и SSL-сертификат в подарок к сайту.',
  href: BLOG_ROUTES.podklyuchenieDomenaISsl
}
