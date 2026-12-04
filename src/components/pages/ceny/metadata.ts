import type { Metadata } from 'next'
import { SITE_URL } from '@/config/contacts'
import { FULL_URL, TITLE, URL_PATH } from './constants'

const description =
  'Полный прайс: макет через ИИ от 5 000 ₽, лендинг от 20 000 ₽, интернет-магазин от 150 000 ₽, мобильное приложение от 200 000 ₽, ИИ-чат от 5 000 ₽, перенос сайта на свой сервер от 2 000 ₽, поддержка, обучение Битрикс24 и менторство от 2 000 ₽ в час. Цена фиксируется в договоре, оплата по этапам.'

export const metadata: Metadata = {
  title: `${TITLE} — прайс-лист | Виталий Вронский`,
  description,
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: URL_PATH },
  keywords: [
    'цены на разработку сайтов',
    'стоимость разработки сайта',
    'прайс на создание сайта',
    'стоимость мобильного приложения',
    'цена разработки приложения',
    'сколько стоит сайт под ключ'
  ],
  openGraph: {
    type: 'website',
    url: FULL_URL,
    siteName: 'Виталий Вронский',
    title: `${TITLE} — прайс-лист`,
    description,
    locale: 'ru_RU'
  },
  twitter: {
    card: 'summary_large_image',
    title: `${TITLE} — прайс-лист`,
    description
  },
  robots: { index: true, follow: true }
}
