import Link from 'next/link'
import { notFound } from 'next/navigation'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import FaqList from '@/components/ui/FaqList'
import JsonLd from '@/components/seo/JsonLd'
import ContactCta from '@/components/sections/shared/ContactCta'
import NichePage from './NichePage'
import { contacts, SITE_URL } from '@/config/contacts'
import { getNiche } from '@/config/niches'
import { formatPrice, getService, getServices } from '@/config/services'
import {
  breadcrumbNode,
  faqNode,
  graph,
  personNode,
  serviceOfferNode
} from '@/lib/schema'
import { ROUTES, servicePath } from '@/config/routes'

export async function ServicePage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const niche = getNiche(slug)
  if (niche) return <NichePage niche={niche} />

  const service = getService(slug)
  if (!service) notFound()

  const path = servicePath(slug)
  const fullUrl = `${SITE_URL}${path}`
  const others = getServices().filter(item => item.slug !== slug)

  const crumbs = [
    { name: 'Главная', path: ROUTES.home },
    { name: 'Создание сайтов', path: ROUTES.services },
    { name: service.name, path }
  ]

  const jsonLd = graph(
    personNode(),
    serviceOfferNode(service),
    breadcrumbNode(crumbs, `${fullUrl}#breadcrumbs`),
    faqNode(service.faq, `${fullUrl}#faq`)
  )

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <div className='relative z-10'>
          {/* Хиро */}
          <section className='px-4 sm:px-[3vw] pt-12 pb-16 sm:pt-16 sm:pb-20'>
            <div className='w-full'>
              <Breadcrumbs items={crumbs} />

              <h1 className='display text-[clamp(3.25rem,10vw,10.5rem)] leading-[1.02]! mb-8'>
                {service.h1}
              </h1>

              <p className='text-base sm:text-xl text-mute max-w-2xl leading-relaxed mb-8'>
                {service.lead}
              </p>

              {/* Цена и срок */}
              <div className='grid grid-cols-2 gap-4 max-w-md mb-8'>
                <div
                  className='px-5 py-4'
                  style={{
                    background: '#f5f5f5'
                  }}
                >
                  <div className='text-xs uppercase tracking-widest text-mute mb-1'>
                    Цена
                  </div>
                  <div
                    className='text-lg font-bold'
                    style={{ color: service.accent }}
                  >
                    {formatPrice(service.priceFrom)}
                  </div>
                </div>
                <div
                  className='px-5 py-4'
                  style={{
                    background: '#f5f5f5'
                  }}
                >
                  <div className='text-xs uppercase tracking-widest text-mute mb-1'>
                    Срок
                  </div>
                  <div className='text-lg font-bold text-ink'>
                    {service.duration}
                  </div>
                </div>
              </div>

              <div className='flex flex-col sm:flex-row gap-3'>
                <a
                  href='#zayavka'
                  className='inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold text-white text-base transition-all'
                  style={{
                    background: '#111'
                  }}
                >
                  Оставить заявку ↓
                </a>
                <a
                  href={contacts.phoneHref}
                  className='inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold text-base transition-all'
                  style={{ border: '1.5px solid #111', color: '#111' }}
                >
                  {contacts.phone}
                </a>
              </div>
            </div>
          </section>

          {/* Кому подходит */}
          <section className='py-16 sm:py-20 px-4 sm:px-[3vw] bg-white'>
            <div className='w-full'>
              <h2 className='text-2xl font-medium mb-6'>
                Когда это подходящий вариант
              </h2>
              <ol className='grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t-2 border-ink'>
                {service.suitableFor.map((item, i) => (
                  <li
                    key={item}
                    className='group flex items-baseline gap-5 py-6 border-b border-line'
                  >
                    <span
                      aria-hidden='true'
                      className='display text-outline text-5xl w-16 shrink-0 transition-[-webkit-text-fill-color] duration-300 group-hover:[-webkit-text-fill-color:#111]'
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className='text-lg font-medium leading-snug'>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Основной текст: свёрнут в аккордеон — заголовки видны сразу, текст по клику и в индексе */}
          <section className='py-16 sm:py-20 px-4 sm:px-[3vw] grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-x-12 gap-y-8'>
            <div>
              <h2 className='text-2xl font-medium mb-3'>Подробнее о задаче</h2>
              <p className='text-mute max-w-sm'>
                Коротко по главным вопросам — раскройте то, что важно вам
              </p>
            </div>
            <FaqList
              items={service.sections.map(block => ({
                q: block.title,
                a: block.paragraphs
              }))}
            />
          </section>

          {/* Что входит / что отдельно */}
          <section className='py-16 sm:py-20 px-4 sm:px-[3vw] bg-white'>
            <div className='w-full grid md:grid-cols-2 gap-10 md:gap-16'>
              <div>
                <h2 className='text-2xl font-medium mb-6'>
                  Что входит в цену
                </h2>
                <ul className='flex flex-col gap-3'>
                  {service.includes.map(item => (
                    <li
                      key={item}
                      className='flex gap-3 text-sm text-[#333] leading-relaxed'
                    >
                      <span
                        aria-hidden='true'
                        className='mt-0.5 shrink-0'
                        style={{ color: '#111' }}
                      >
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className='text-2xl font-medium mb-6'>
                  Считается отдельно
                </h2>
                <p className='text-sm text-mute mb-6 leading-relaxed'>
                  Не потому что «доплата потом», а потому что объём этих задач
                  сильно различается от проекта к проекту. Обсуждаем на брифе и
                  включаем в договор, если нужны.
                </p>
                <ul className='flex flex-col gap-3'>
                  {service.extras.map(item => (
                    <li
                      key={item}
                      className='flex gap-3 text-sm text-mute leading-relaxed'
                    >
                      <span
                        aria-hidden='true'
                        className='mt-0.5 shrink-0 text-mute'
                      >
                        +
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className='py-16 sm:py-20 px-4 sm:px-[3vw]'>
            <div className='w-full'>
              <h2 className='text-2xl font-medium mb-10'>
                Частые вопросы
              </h2>
              <FaqList items={service.faq} />
            </div>
          </section>

          {/* Заявка */}
          <section id='zayavka' className='py-16 sm:py-20 px-4 sm:px-[3vw] bg-white'>
            <div className='w-full'>
              <h2 className='display text-[clamp(3.5rem,11vw,11rem)] leading-[0.92]! mb-6'>
                Обсудим
                <br />
                <span className='text-outline'>ваш проект</span>
              </h2>
              <p className='text-mute mb-8 max-w-2xl leading-relaxed'>
                Разбор задачи занимает 20–30 минут. По итогам у вас есть
                понимание объёма, цены и сроков — без обязательств продолжать.
              </p>
              <ContactCta />
            </div>
          </section>

          {/* Другие типы */}
          <section className='py-16 sm:py-20 px-4 sm:px-[3vw]'>
            <div className='w-full'>
              <h2 className='text-2xl font-medium mb-4'>
                Другие типы сайтов
              </h2>
              <p className='text-mute mb-8 max-w-2xl leading-relaxed'>
                Если не уверены, какой вариант подходит под задачу — это
                нормально. Разберём на первом разговоре.
              </p>

              <div className='grid sm:grid-cols-3 gap-4 mb-10'>
                {others.map(item => (
                  <Link
                    key={item.slug}
                    href={servicePath(item.slug)}
                    className='group p-5 border border-line bg-soft hover:border-ink hover:bg-soft transition-all'
                  >
                    <h3 className='text-base font-semibold text-ink mb-2 group-hover:text-mute transition-colors'>
                      {item.name}
                    </h3>
                    <p className='text-sm text-mute leading-relaxed mb-3'>
                      {item.purpose}
                    </p>
                    <span
                      className='text-xs font-medium'
                      style={{ color: item.accent }}
                    >
                      {formatPrice(item.priceFrom)}
                    </span>
                  </Link>
                ))}
              </div>

              <Link
                href={ROUTES.services}
                className='inline-flex items-center gap-2 text-sm text-mute hover:text-ink transition-colors'
              >
                ← Все услуги по созданию сайтов
              </Link>
            </div>
          </section>
        </div>

      </main>
    </>
  )
}
