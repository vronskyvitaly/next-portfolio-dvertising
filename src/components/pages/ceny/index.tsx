import Link from 'next/link'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import FaqList from '@/components/ui/FaqList'
import JsonLd from '@/components/seo/JsonLd'
import ContactCta from '@/components/sections/shared/ContactCta'
import {
  CRUMBS,
  formatPriceItem,
  jsonLd,
  priceGroups,
  pricesFaq,
  pricingRules
} from '@/common/data/pages/ceny'
import type { PriceItem } from '@/common/data/pages/ceny'

function PriceRow({ item }: { item: PriceItem }) {
  const body = (
    <>
      <div className='min-w-0'>
        <h3 className='text-lg sm:text-xl font-semibold leading-snug'>
          {item.name}
          {item.href && (
            <span
              aria-hidden='true'
              className='inline-block ml-2 text-mute transition-transform duration-300 group-hover:translate-x-1'
            >
              →
            </span>
          )}
        </h3>
        <p className='mt-2 text-[15px] text-mute leading-relaxed max-w-2xl'>
          {item.note}
        </p>
      </div>
      <div className='sm:text-right shrink-0'>
        <div className='display text-[clamp(1.75rem,3vw,2.5rem)] leading-none! whitespace-nowrap'>
          {formatPriceItem(item)}
        </div>
        {item.duration && (
          <div className='mt-2 text-sm text-mute whitespace-nowrap'>
            Срок: {item.duration}
          </div>
        )}
      </div>
    </>
  )

  const className =
    'flex flex-col sm:flex-row sm:items-start justify-between gap-x-10 gap-y-4 py-7 border-b border-line'

  return item.href ? (
    <li>
      <Link
        href={item.href}
        className={`group ${className} transition-colors hover:bg-soft sm:-mx-4 sm:px-4`}
      >
        {body}
      </Link>
    </li>
  ) : (
    <li className={className}>{body}</li>
  )
}

export function CenyPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <main className='text-ink'>
        {/* Хиро */}
        <section className='px-4 sm:px-[3vw] pt-12 pb-12 sm:pt-16 sm:pb-16'>
          <Breadcrumbs items={CRUMBS} />
          <h1 className='display text-[clamp(3.25rem,10vw,10.5rem)] leading-[1.02]! mb-8'>
            Цены <span className='text-outline'>и сроки</span>
          </h1>
          <p className='text-base sm:text-xl text-mute max-w-2xl leading-relaxed mb-8'>
            Всё, что я делаю, на одной странице: от отдельного макета до
            мобильного приложения, сервера и менторства. Указаны нижние границы —
            точную цену называю после разбора задачи.
          </p>
          <a
            href='#zayavka'
            className='inline-flex items-center justify-center h-12 px-7 rounded-full bg-ink text-white font-medium whitespace-nowrap transition-colors hover:bg-[#3a3a3a]'
          >
            Оставить заявку ↓
          </a>
        </section>

        {/* Прайс по группам */}
        {priceGroups.map((group, i) => (
          <section
            key={group.title}
            className='px-4 sm:px-[3vw] py-10 sm:py-14 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] gap-x-12 gap-y-2'
          >
            <div className='border-t-2 border-ink pt-5'>
              <span className='text-sm text-mute tabular-nums'>
                {String(i + 1).padStart(2, '0')} / {String(priceGroups.length).padStart(2, '0')}
              </span>
              <h2 className='display text-[clamp(2rem,4vw,3.5rem)] leading-[0.95]! mt-2'>
                {group.title}
              </h2>
            </div>
            <ul className='lg:border-t-2 lg:border-ink'>
              {group.items.map(item => (
                <PriceRow key={item.name} item={item} />
              ))}
            </ul>
          </section>
        ))}

        {/* Как считается цена */}
        <section className='mt-10 sm:mt-16 bg-ink text-white px-4 sm:px-[3vw] py-16 sm:py-24'>
          <h2 className='display text-[clamp(2.5rem,7vw,6.5rem)] mb-12'>
            Как считаю <span className='text-outline [--stroke:#fff]'>цену</span>
          </h2>
          <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10'>
            {pricingRules.map(rule => (
              <div key={rule.title} className='border-t-2 border-white pt-4'>
                <h3 className='display text-[1.75rem] leading-none! mb-3'>
                  {rule.title}
                </h3>
                <p className='text-[15px] text-[#bdbdbd] leading-relaxed'>
                  {rule.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className='py-16 sm:py-24 px-4 sm:px-[3vw] grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-x-12 gap-y-8'>
          <h2 className='text-2xl font-medium'>Вопросы о цене</h2>
          <FaqList items={pricesFaq} />
        </section>

        {/* Заявка */}
        <section id='zayavka' className='scroll-mt-20 pb-16 sm:pb-24 px-4 sm:px-[3vw]'>
          <h2 className='display text-[clamp(3.5rem,11vw,11rem)] leading-[0.92]! mb-6'>
            Обсудим
            <br />
            <span className='text-outline'>ваш проект</span>
          </h2>
          <p className='text-mute mb-8 max-w-2xl leading-relaxed'>
            Первый шаг — разбор задачи: 20–30 минут разговора, по итогам
            которых у вас есть понимание объёма, цены и сроков. Бесплатно и
            без обязательств.
          </p>
          <ContactCta />
        </section>
      </main>
    </>
  )
}
