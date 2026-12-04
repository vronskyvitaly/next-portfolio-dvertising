import Link from 'next/link'
import { contacts } from '@/config/contacts'
import { ROUTES } from '@/config/routes'

export default function Contact() {
  const ways = [
    { label: 'Telegram', value: contacts.telegramHandle, href: contacts.telegram, external: true },
    {
      label: 'Бриф на сайте',
      value: 'Заполнить бриф',
      hint: 'Дойдёт сразу до меня — быстрее начнём проект',
      href: ROUTES.brief,
      cta: true
    },
    { label: 'Телефон', value: contacts.phone, href: contacts.phoneHref },
    { label: 'Почта', value: contacts.email, href: contacts.emailHref }
  ]

  return (
    <section id='contact' className='scroll-mt-20 px-4 sm:px-[3vw] pt-14 sm:pt-24 text-ink'>
      <h2 className='display text-[clamp(3.5rem,13vw,13rem)]'>
        Готовы
        <br />
        <span className='text-outline'>начать?</span>
      </h2>
      <p className='mt-5 text-mute text-base sm:text-lg'>
        Выберите удобный способ — отвечу лично в течение дня
      </p>

      <div className='mt-8 grid sm:grid-cols-2 lg:grid-cols-4 border-t-2 border-ink'>
        {ways.map(way => {
          const inner = (
            <>
              <span className='text-sm text-mute'>{way.label}</span>
              {'cta' in way && way.cta ? (
                <>
                  <span className='text-lg sm:text-xl font-medium'>
                    {way.value}{' '}
                    <span
                      aria-hidden='true'
                      className='inline-block transition-transform duration-300 group-hover:translate-x-1'
                    >
                      →
                    </span>
                  </span>
                  <span className='text-sm text-mute leading-snug'>{way.hint}</span>
                </>
              ) : (
                <span className='text-lg sm:text-xl font-medium break-all sm:break-normal'>
                  {way.value}
                </span>
              )}
            </>
          )
          const cls =
            'group flex flex-col gap-1 py-5 pr-4 border-b border-line transition-[padding] duration-300 hover:pl-2'
          return way.href.startsWith('/') ? (
            <Link key={way.label} href={way.href} className={cls}>
              {inner}
            </Link>
          ) : (
            <a
              key={way.label}
              href={way.href}
              className={cls}
              {...(way.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {inner}
            </a>
          )
        })}
      </div>
    </section>
  )
}
