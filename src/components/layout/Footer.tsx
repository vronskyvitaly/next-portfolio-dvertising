import Link from 'next/link'
import { contacts } from '@/config/contacts'
import { siteConfig } from '@/config/site.config'
import { LEGAL_ROUTES, ROUTES, SERVICE_ROUTES } from '@/config/routes'

const columns = [
  {
    title: 'Услуги',
    links: [
      { label: 'Создание сайтов', href: ROUTES.services },
      { label: 'Лендинг', href: SERVICE_ROUTES.lending },
      { label: 'Корпоративный сайт', href: SERVICE_ROUTES.corporate },
      { label: 'Интернет-магазин', href: SERVICE_ROUTES.shop },
      { label: 'Веб-приложение', href: SERVICE_ROUTES.webApp }
    ]
  },
  {
    title: 'Связь',
    links: [
      { label: 'Telegram', href: contacts.telegram, external: true },
      { label: contacts.phone, href: contacts.phoneHref },
      { label: contacts.email, href: contacts.emailHref },
      { label: 'Заполнить бриф', href: ROUTES.brief }
    ]
  },
  {
    title: 'Ещё',
    links: [
      { label: 'Цены', href: ROUTES.prices },
      { label: 'Блог', href: ROUTES.blog },
      { label: 'Портфолио', href: contacts.portfolio, external: true },
      { label: 'Правовая информация', href: ROUTES.legal },
      { label: 'Политика конфиденциальности', href: LEGAL_ROUTES.privacyPolicy }
    ]
  }
]

// Чёрный футер одинаково смотрится и на белых, и на тёмных страницах
export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className='mt-16 sm:mt-28 bg-ink text-white px-4 sm:px-[3vw] pt-14 pb-10'>
      <div className='grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))]'>
        <Link href={ROUTES.home} className='display text-[clamp(2.25rem,4vw,3.5rem)]'>
          Разработка
          <br />
          <span className='text-outline [--stroke:#fff]'>под ключ</span>
        </Link>

        {columns.map(col => (
          <div key={col.title}>
            <p className='font-medium mb-3'>{col.title}</p>
            <ul className='space-y-2 text-[15px] text-[#9a9a9a]'>
              {col.links.map(link => (
                <li key={link.label}>
                  {link.href.startsWith('/') ? (
                    <Link href={link.href} className='hover:text-white transition-colors'>
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className='hover:text-white transition-colors break-all sm:break-normal'
                      {...('external' in link && link.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Instagram: подписка ради редких скидок при свободном графике */}
      <div className='mt-12 pt-8 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6'>
        <div className='max-w-2xl'>
          <p className='display text-[clamp(1.5rem,2.6vw,2.25rem)] leading-none! mb-3'>
            Веду блог в Instagram*
          </p>
          <p className='text-[15px] text-[#bdbdbd] leading-relaxed'>
            Подписывайтесь: иногда там появляются скидки — когда загрузка
            небольшая и я уверен, что успею сделать ваш проект в срок.
          </p>
          <p className='mt-3 text-xs text-[#6b6b6b]'>
            * Instagram принадлежит компании Meta, признанной экстремистской
            организацией и запрещённой в России.
          </p>
        </div>
        <a
          href={contacts.instagram}
          target='_blank'
          rel='noopener noreferrer'
          className='shrink-0 self-start lg:self-auto inline-flex items-center h-12 px-6 rounded-full bg-white text-ink text-sm font-medium transition-colors hover:bg-[#d9d9d9]'
        >
          Подписаться {contacts.instagramHandle} →
        </a>
      </div>

      <div className='mt-10 pt-6 border-t border-white/15 flex flex-wrap justify-between gap-3 text-sm text-[#9a9a9a]'>
        <span>
          © {currentYear} {siteConfig.operator.fullName}, самозанятый, ИНН{' '}
          {siteConfig.operator.inn}
        </span>
        <span>Самозанятый: договор и чек на каждую оплату. Работаю с клиентами из России и других стран</span>
      </div>
    </footer>
  )
}
