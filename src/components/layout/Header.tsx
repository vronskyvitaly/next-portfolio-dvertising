import Link from 'next/link'
import TelegramIcon from '@/components/ui/TelegramIcon'
import { contacts } from '@/config/contacts'
import { ROUTES } from '@/config/routes'
import { navLinks, promo } from '@/common/data/sections/layout/header'

export default function Header() {
  return (
    <>
      {/* Промо-полоса */}
      <div className='bg-ink text-white text-center text-sm px-4 py-2.5'>
        <b className='font-semibold'>{promo.text}</b>{' '}
        <span className='hidden sm:inline'>{promo.extra} </span>
        <Link href={promo.href} className='underline underline-offset-2 ml-1'>
          Подробнее
        </Link>
      </div>

      <header className='sticky top-0 z-40 h-16 grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-[3vw] bg-white/95 backdrop-blur border-b border-line text-ink'>
        <Link href={ROUTES.home} className='display text-lg sm:text-xl leading-none!'>
          Разработка сайтов и приложений
        </Link>

        <nav aria-label='Основное меню' className='hidden lg:flex gap-7 font-medium'>
          {navLinks.map(link => (
            <Link
              key={link.label}
              href={link.href}
              className='py-1.5 bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-position-[0_100%] bg-size-[0_2px] transition-[background-size] duration-300 hover:bg-size-[100%_2px]'
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href={contacts.telegram}
          target='_blank'
          rel='noopener noreferrer'
          className='justify-self-end inline-flex items-center gap-2 h-10 sm:h-11 px-4 sm:px-6 rounded-full bg-ink text-white text-sm sm:text-[15px] font-medium whitespace-nowrap transition-colors hover:bg-[#3a3a3a]'
        >
          <TelegramIcon className='w-4 h-4 sm:w-[18px] sm:h-[18px]' />
          <span>
            <span className='hidden sm:inline'>Написать в </span>Telegram
          </span>
        </a>
      </header>
    </>
  )
}
