import { contacts } from '@/config/contacts'
import { services } from '@/common/data/sections/home/services'
import { stats } from '@/common/data/sections/home/hero'

function AndroidIcon() {
  return (
    <svg
      viewBox='0 0 24 28'
      className='w-full h-full fill-current overflow-visible'
    >
      <path
        d='M7.2 3.6 5.6 1M16.8 3.6 18.4 1'
        stroke='currentColor'
        strokeWidth='1.3'
        strokeLinecap='round'
      />
      <path d='M4 10a8 7.6 0 0 1 16 0H4Z' />
      <circle className='android-eye' cx='9' cy='6.9' r='1.15' fill='#fff' />
      <circle className='android-eye' cx='15' cy='6.9' r='1.15' fill='#fff' />
      <path d='M4 11h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V11Z' />
      <rect x='0.4' y='11' width='2.7' height='8.5' rx='1.35' />
      <rect
        className='android-arm'
        x='20.9'
        y='11'
        width='2.7'
        height='8.5'
        rx='1.35'
      />
      <rect x='7.3' y='21' width='2.7' height='6.8' rx='1.35' />
      <rect x='14' y='21' width='2.7' height='6.8' rx='1.35' />
    </svg>
  )
}

export default function Hero() {
  // Строка дублируется, чтобы бегущая лента шла без разрыва
  const ticker = [...services, ...services]

  return (
    <>
      <section className='px-4 sm:px-[3vw] pt-8 sm:pt-14 pb-10 sm:pb-16 text-ink'>
        <h1 className='display pt-[0.2em] text-[clamp(2.75rem,13.5vw,14rem)]'>
          {/* Для поисковиков и экранных чтецов — правильное написание с «й».
              Визуально «й» заменена на «и»: крышка «Й» в плотном наборе
              врезается в букву строкой выше. */}
          <span className='sr-only'>
            Разработка сайтов и приложений под ключ
          </span>
          <span aria-hidden='true'>
            <span className='reveal-line'>
              <span>Разработка саитов</span>
            </span>{' '}
            <span className='reveal-line'>
              {/* Из-за верхней перекладины «Е» выглядывает робот Android:
                  поднимается, машет рукой, моргает и прячется */}
              <span className='isolate'>
                и прилож
                <span className='relative'>
                  Е
                  <span className='peek'>
                    <AndroidIcon />
                  </span>
                </span>
                нии
              </span>
            </span>{' '}
            <span className='reveal-line'>
              <span>
                <span className='text-outline'>под ключ</span>
              </span>
            </span>
          </span>
        </h1>

        <div className='fade-rise mt-6 sm:mt-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6'>
          <p className='max-w-xl text-base sm:text-lg leading-relaxed'>
            Сайты, интернет-магазины, веб- и мобильные приложения, Telegram-боты
            и CRM. Беру задачу целиком: структура, дизайн, код, запуск и
            поддержка. Вам не нужно собирать команду.
          </p>
          <div className='flex flex-wrap gap-2.5 w-full sm:w-auto'>
            <a
              href='#contact'
              className='flex-1 sm:flex-none inline-flex items-center justify-center h-12 px-4 sm:px-7 whitespace-nowrap rounded-full bg-ink text-white font-medium transition-colors hover:bg-[#3a3a3a]'
            >
              К контактам ↓
            </a>
            <a
              href={contacts.portfolio}
              target='_blank'
              rel='noopener noreferrer'
              className='flex-1 sm:flex-none inline-flex items-center justify-center h-12 px-4 sm:px-7 whitespace-nowrap rounded-full border-[1.5px] border-ink font-medium transition-colors hover:bg-ink hover:text-white'
            >
              Портфолио
              {/* Стрелка svg, а не символ «↗»: iOS рисует его эмодзи в синей рамке */}
              <svg
                aria-hidden='true'
                viewBox='0 0 16 16'
                className='ml-2 w-3.5 h-3.5 fill-none stroke-current stroke-2'
              >
                <path d='M4 12 12 4M5.5 4H12v6.5' strokeLinecap='round' strokeLinejoin='round' />
              </svg>
            </a>
          </div>
        </div>

        {/* Трастовые цифры */}
        <dl className='fade-rise mt-10 sm:mt-14 grid grid-cols-3 border-t-2 border-ink'>
          {stats.map(stat => (
            <div key={stat.label} className='pt-4 pr-3'>
              <dt className='text-sm text-mute whitespace-nowrap'>{stat.label}</dt>
              <dd className='display text-[clamp(1.75rem,4.5vw,3.5rem)] mt-1'>
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Бегущая строка со всеми услугами */}
      <div
        aria-hidden='true'
        className='bg-ink text-white overflow-hidden py-3.5'
      >
        <div className='marquee-track display text-[clamp(2.5rem,6vw,5.5rem)]'>
          {ticker.map((s, i) => (
            <span
              key={`${s.title}-${i}`}
              className={`pr-[0.5em] whitespace-nowrap ${i % 2 ? 'text-outline [--stroke:#fff]' : ''}`}
            >
              {s.title}
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
