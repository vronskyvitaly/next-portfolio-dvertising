import Link from 'next/link'
import FaqList from '@/components/ui/FaqList'
import { homeFaq } from '@/config/faq'
import { ROUTES } from '@/config/routes'

export default function Faq() {
  return (
    <section
      id='faq'
      className='scroll-mt-20 px-4 sm:px-[3vw] pt-14 sm:pt-24 text-ink grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-x-12 gap-y-8'
    >
      <div>
        <h2 className='display text-[clamp(2.75rem,7vw,6.5rem)]'>
          Частые
          <br />
          <span className='text-outline'>вопросы</span>
        </h2>
        <p className='mt-5 text-mute text-base sm:text-lg max-w-sm'>
          Отвечаю на то, что спрашивают чаще всего
        </p>
        <Link
          href={ROUTES.services}
          className='mt-6 inline-flex items-center h-12 px-6 rounded-full border-[1.5px] border-ink font-medium transition-colors hover:bg-ink hover:text-white'
        >
          Цены и сроки создания сайтов
        </Link>
      </div>

      <FaqList items={homeFaq} />
    </section>
  )
}
