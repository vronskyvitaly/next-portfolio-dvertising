import Link from 'next/link'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import FaqList from '@/components/ui/FaqList'
import JsonLd from '@/components/seo/JsonLd'
import ContactCta from '@/components/sections/shared/ContactCta'
import { contacts, SITE_URL } from '@/config/contacts'
import { getNiches, getNicheService, type NicheType } from '@/config/niches'
import { getPosts } from '@/config/posts'
import { formatPrice } from '@/config/services'
import {
  breadcrumbNode,
  faqNode,
  graph,
  nicheServiceNode,
  personNode
} from '@/lib/schema'
import { ROUTES, blogPath, servicePath } from '@/config/routes'

/**
 * Отраслевая страница. Вёрстка повторяет страницу типа сайта
 * (src/app/sozdanie-saytov/[slug]/page.tsx), но вместо «что входит в цену»
 * показывает, что нужно сайту именно этой отрасли.
 */
export default function NichePage({ niche }: { niche: NicheType }) {
  const service = getNicheService(niche)
  const path = servicePath(niche.slug)
  const fullUrl = `${SITE_URL}${path}`
  const otherNiches = getNiches().filter(item => item.slug !== niche.slug)
  const relatedPosts = getPosts().filter(post =>
    niche.relatedPosts.includes(post.slug)
  )

  const crumbs = [
    { name: 'Главная', path: ROUTES.home },
    { name: 'Создание сайтов', path: ROUTES.services },
    { name: niche.name, path }
  ]

  const jsonLd = graph(
    personNode(),
    nicheServiceNode(niche, service),
    breadcrumbNode(crumbs, `${fullUrl}#breadcrumbs`),
    faqNode(niche.faq, `${fullUrl}#faq`)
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
                {niche.h1}
              </h1>

              <p className='text-base sm:text-xl text-mute max-w-2xl leading-relaxed mb-8'>
                {niche.lead}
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
                    style={{ color: niche.accent }}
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

          {/* Задачи */}
          <section className='py-16 sm:py-20 px-4 sm:px-[3vw] bg-white'>
            <div className='w-full'>
              <h2 className='text-2xl font-medium mb-6'>
                С какими задачами приходят
              </h2>
              <ol className='grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t-2 border-ink'>
                {niche.tasks.map((item, i) => (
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

          {/* Что нужно сайту отрасли */}
          <section className='py-16 sm:py-20 px-4 sm:px-[3vw]'>
            <div className='w-full'>
              <h2 className='text-2xl font-medium mb-8'>
                Что закладываю в структуру
              </h2>
              <div className='grid sm:grid-cols-2 gap-4'>
                {niche.features.map(item => (
                  <div
                    key={item.title}
                    className='p-6'
                    style={{
                      background: '#f5f5f5'
                    }}
                  >
                    <h3
                      className='text-lg font-semibold mb-2'
                      style={{ color: niche.accent }}
                    >
                      {item.title}
                    </h3>
                    <p className='text-sm text-mute leading-relaxed'>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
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
              items={niche.sections.map(block => ({
                q: block.title,
                a: block.paragraphs
              }))}
            />
          </section>

          {/* FAQ */}
          <section className='py-16 sm:py-20 px-4 sm:px-[3vw]'>
            <div className='w-full'>
              <h2 className='text-2xl font-medium mb-10'>
                Частые вопросы
              </h2>
              <FaqList items={niche.faq} />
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

          {/* Перелинковка */}
          <section className='py-16 sm:py-20 px-4 sm:px-[3vw]'>
            <div className='w-full'>
              {relatedPosts.length > 0 && (
                <>
                  <h2 className='text-2xl font-medium mb-8'>
                    Подробнее в статьях
                  </h2>
                  <div className='grid sm:grid-cols-3 gap-4 mb-16'>
                    {relatedPosts.map(post => (
                      <Link
                        key={post.slug}
                        href={blogPath(post.slug)}
                        className='group p-5 border border-line bg-soft hover:border-ink hover:bg-soft transition-all'
                      >
                        <h3 className='text-base font-semibold text-ink mb-2 group-hover:text-mute transition-colors leading-snug'>
                          {post.title}
                        </h3>
                        <p className='text-sm text-mute leading-relaxed'>
                          {post.excerpt}
                        </p>
                      </Link>
                    ))}
                  </div>
                </>
              )}

              <h2 className='text-2xl font-medium mb-8'>
                Сайты для других отраслей
              </h2>
              <div className='grid sm:grid-cols-3 gap-4 mb-10'>
                {otherNiches.map(item => (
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
                      {formatPrice(getNicheService(item).priceFrom)}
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
