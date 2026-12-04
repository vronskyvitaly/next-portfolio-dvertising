import Link from 'next/link'
import { contacts } from '@/config/contacts'
import { ROUTES } from '@/config/routes'

/**
 * Блок «как со мной связаться» для коммерческих страниц.
 *
 * Два сценария (быстро — Telegram, подробно — бриф) плюс прямые контакты.
 * Отдельной формы заявки на страницах нет намеренно — все обращения идут
 * через бриф и мессенджеры.
 */
export default function ContactCta() {
  const tile =
    '@container group relative flex flex-col justify-between gap-8 min-h-[22rem] lg:min-h-0 lg:aspect-[4/3.4] p-[clamp(22px,3vw,40px)] overflow-hidden transition-transform duration-500 hover:-translate-y-1'

  return (
    <div>
      <div className='grid sm:grid-cols-2 gap-3'>
        {/* Быстрый сценарий — переписка */}
        <a
          href={contacts.telegram}
          target='_blank'
          rel='noopener noreferrer'
          className={`${tile} bg-ink text-white`}
        >
          <span className='display text-[26cqi] leading-[0.82]! transition-transform duration-700 group-hover:translate-x-[3cqi]'>
            Чат
          </span>
          <div>
            <small className='block text-sm text-[#9a9a9a] mb-2'>
              Быстро · Telegram
            </small>
            <p className='display text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none! mb-3'>
              Написать в Telegram
            </p>
            <p className='text-sm text-[#bdbdbd] leading-relaxed max-w-md mb-6'>
              Опишите задачу в двух словах — разберём детали в переписке и
              договоримся о звонке, если он нужен.
            </p>
            <span className='inline-flex items-center h-12 px-6 rounded-full bg-white text-ink text-sm font-medium'>
              {contacts.telegramHandle} →
            </span>
          </div>
        </a>

        {/* Подробный сценарий — бриф */}
        <Link href={ROUTES.brief} className={`${tile} bg-soft text-ink`}>
          <span className='display text-outline text-[26cqi] leading-[0.82]! transition-transform duration-700 group-hover:translate-x-[3cqi]'>
            Бриф
          </span>
          <div>
            <small className='block text-sm text-mute mb-2'>
              Подробно · ~3 минуты
            </small>
            <p className='display text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none! mb-3'>
              Узнать цену и срок
            </p>
            <p className='text-sm text-mute leading-relaxed max-w-md mb-6'>
              Ответьте на несколько вопросов о задаче — я получу всё нужное для
              оценки и вернусь с решением, сроком и ценой.
            </p>
            <span className='inline-flex items-center h-12 px-6 rounded-full bg-ink text-white text-sm font-medium'>
              Заполнить бриф →
            </span>
          </div>
        </Link>
      </div>

      {/* Прямые контакты */}
      <div className='mt-6 grid sm:grid-cols-2 border-t-2 border-ink'>
        <a
          href={contacts.phoneHref}
          className='flex flex-col gap-1 py-5 pr-4 border-b border-line transition-[padding] duration-300 hover:pl-2'
        >
          <span className='text-sm text-mute'>Телефон</span>
          <span className='text-lg sm:text-xl font-medium'>{contacts.phone}</span>
        </a>
        <a
          href={contacts.emailHref}
          className='flex flex-col gap-1 py-5 pr-4 border-b border-line transition-[padding] duration-300 hover:pl-2'
        >
          <span className='text-sm text-mute'>Почта</span>
          <span className='text-lg sm:text-xl font-medium break-all sm:break-normal'>
            {contacts.email}
          </span>
        </a>
      </div>
    </div>
  )
}
