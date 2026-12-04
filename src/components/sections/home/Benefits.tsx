import TelegramIcon from '@/components/ui/TelegramIcon'
import { contacts } from '@/config/contacts'
import { benefits } from '@/common/data/sections/home/benefits'

export default function Benefits() {
  return (
    <section
      id='benefits'
      className='mt-14 sm:mt-24 bg-ink text-white px-4 sm:px-[3vw] py-16 sm:py-32'
    >
      <h2 className='display text-[clamp(3rem,10vw,10rem)]'>
        Одна задача.
        <br />
        <span className='text-outline [--stroke:#fff]'>Один исполнитель.</span>
      </h2>

      <div className='mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-6'>
        <p className='max-w-xl text-base sm:text-lg text-[#bdbdbd] leading-relaxed'>
          Работаю официально как самозанятый: договор и чек на каждую оплату. Клиенты — из России и других стран. Вы общаетесь
          напрямую с разработчиком, без менеджеров и испорченного телефона.
        </p>
        <a
          href={contacts.telegram}
          target='_blank'
          rel='noopener noreferrer'
          className='inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-full bg-white text-ink font-medium whitespace-nowrap transition-colors hover:bg-[#d9d9d9]'
        >
          <TelegramIcon />
          Консультация в Telegram
        </a>
      </div>

      <div className='mt-14 sm:mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10'>
        {benefits.map(benefit => (
          <div key={benefit.title} className='border-t-2 border-white pt-4'>
            <h3 className='display text-[1.75rem] leading-none! mb-3'>
              {benefit.title}
            </h3>
            <p className='text-[15px] text-[#bdbdbd] leading-relaxed'>
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
