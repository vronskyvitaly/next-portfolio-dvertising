import Link from 'next/link'
import Shelf from '@/components/ui/Shelf'
import { ROUTES } from '@/config/routes'
import { services } from '@/common/data/sections/home/services'

export default function Services() {
  const total = String(services.length).padStart(2, '0')

  return (
    <section id='services' className='scroll-mt-20 px-4 sm:px-[3vw] pt-14 sm:pt-24 text-ink'>
      <Shelf
        title='Услуги'
        action={
          <Link
            href={ROUTES.prices}
            className='inline-flex items-center h-12 px-5 rounded-full border-[1.5px] border-ink text-sm font-medium whitespace-nowrap transition-colors hover:bg-ink hover:text-white'
          >
            Смотреть все цены
          </Link>
        }
      >
        {services.map((service, i) => {
          const dark = i % 2 === 0
          const card = (
            <>
              <div
                className={`@container relative aspect-square overflow-hidden transition-[background-color,color,box-shadow] duration-500 ${
                  dark
                    ? 'bg-ink text-white group-hover:bg-white group-hover:text-ink group-hover:shadow-[inset_0_0_0_2px_#111]'
                    : 'bg-soft text-ink group-hover:bg-ink group-hover:text-white'
                }`}
              >
                <div className='absolute inset-0 flex flex-col justify-between p-[6cqi]'>
                  <div className='flex items-center justify-between text-sm'>
                    <span className='opacity-60 tabular-nums'>
                      {String(i + 1).padStart(2, '0')} / {total}
                    </span>
                    <span
                      aria-hidden='true'
                      className='w-11 h-11 rounded-full border-[1.5px] border-current grid place-items-center transition-transform duration-500 group-hover:-rotate-45'
                    >
                      <svg width='16' height='16' viewBox='0 0 16 16' fill='none'>
                        <path d='M3 8h10M9 4l4 4-4 4' stroke='currentColor' strokeWidth='1.6' />
                      </svg>
                    </span>
                  </div>
                  <div>
                    <span
                      className='display fit-word block'
                      style={{ '--l': Math.max(service.word.length, 4) } as React.CSSProperties}
                    >
                      {service.word}
                    </span>
                    <span className='block mt-4 text-[15px] opacity-70 max-w-[28ch]'>
                      {service.description}
                    </span>
                  </div>
                </div>
              </div>
              <div className='flex items-baseline justify-between gap-3 mt-3.5'>
                <h3 className='text-base font-medium'>{service.title}</h3>
                <span className='text-[15px] text-mute whitespace-nowrap group-hover:text-ink transition-colors'>
                  {service.href ? 'Подробнее' : 'Обсудить'}
                </span>
              </div>
            </>
          )
          const cls = 'group snap-start shrink-0 basis-[78vw] sm:basis-[clamp(280px,29vw,460px)]'
          return service.href ? (
            <Link key={service.title} href={service.href} className={cls}>
              {card}
            </Link>
          ) : (
            <a key={service.title} href='#contact' className={cls}>
              {card}
            </a>
          )
        })}
      </Shelf>
    </section>
  )
}
