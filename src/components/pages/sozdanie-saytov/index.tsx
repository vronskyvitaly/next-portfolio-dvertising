import Link from 'next/link'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import FaqList from '@/components/ui/FaqList'
import JsonLd from '@/components/seo/JsonLd'
import PriceMosaic from '@/components/sections/shared/PriceMosaic'
import ContactCta from '@/components/sections/shared/ContactCta'
import { contacts } from '@/config/contacts'
import { getNicheService } from '@/config/niches'
import { formatPrice } from '@/config/services'
import { siteConfig } from '@/config/site.config'
import { ROUTES, blogPath, servicePath } from '@/config/routes'
import {
  services,
  niches,
  priceRows,
  relatedPosts,
  jsonLd,
  stages,
  CRUMBS,
  hubFaq,
  trustStrip,
  priceStructure,
  budgetScenarios,
  included,
  honestTakes,
  contractorQuestions,
  guarantees
} from '@/common/data/pages/sozdanie-saytov'

export function SozdanieSaytovPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <div className='relative z-10'>
          {/* Хиро */}
          <section className='px-4 sm:px-[3vw] pt-12 pb-16 sm:pt-16 sm:pb-24'>
            <div className='w-full'>
              <Breadcrumbs items={CRUMBS} />

              <p className='text-xs uppercase tracking-[0.25em] text-mute mb-5 font-mono'>
                Виталий Вронский — разработчик
              </p>

              <h1 className='display text-[clamp(3.25rem,10vw,10.5rem)] leading-[1.02]! mb-8'>
                Создание сайтов <span className='text-outline'>под ключ</span>
              </h1>

              <p className='text-base sm:text-xl text-mute max-w-2xl leading-relaxed mb-8'>
                Лендинги, корпоративные сайты, интернет-магазины и
                веб-приложения. Состав работ, цену и сроки фиксирую в договоре
                до старта, код проекта передаю вам. Работаю удалённо по всей
                России.
              </p>

              <div className='flex flex-col sm:flex-row gap-3 mb-12'>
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
                  className='inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-all'
                  style={{ border: '1.5px solid #111', color: '#111' }}
                >
                  {contacts.phone}
                </a>
              </div>

              {/* Трастовая полоса — видна на всех разрешениях */}
              <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>
                {trustStrip.map(item => (
                  <div
                    key={item.label}
                    className='px-4 py-4 text-center sm:text-left'
                    style={{
                      background: '#f5f5f5'
                    }}
                  >
                    <div className='display text-2xl sm:text-3xl'>
                      {item.value}
                    </div>
                    <div className='text-xs text-mute mt-1'>{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Цены */}
          <section id='ceny' className='py-16 sm:py-24 px-4 sm:px-[3vw] bg-white'>
            <div className='w-full'>
              <h2 className='text-2xl font-medium mb-4'>
                Сколько стоит сайт и за какой срок будет готов
              </h2>
              <p className='text-mute mb-10 max-w-2xl leading-relaxed'>
                В каждую цену входит полный цикл работ: разбор задачи,
                структура, дизайн, вёрстка, формы заявки, SEO-подготовка и
                запуск. Итоговую сумму называю после разбора задачи и фиксирую в
                договоре до старта.
              </p>

              <div className='grid sm:grid-cols-2 gap-4'>
                {priceRows.map(row => {
                  const card = (
                    <>
                      <div className='flex items-start justify-between gap-4 mb-3'>
                        <h3 className='text-lg font-semibold text-ink'>
                          {row.name}
                        </h3>
                        <span
                          className='text-sm font-semibold whitespace-nowrap'
                          style={{ color: row.accent }}
                        >
                          {formatPrice(row.priceFrom)}
                        </span>
                      </div>
                      <p className='text-sm text-mute leading-relaxed mb-4'>
                        {row.purpose}
                      </p>
                      <div className='mt-auto flex items-center justify-between gap-3'>
                        <span className='text-xs text-mute'>
                          Срок: {row.duration}
                        </span>
                        {row.href && (
                          <span
                            className='text-xs font-medium'
                            style={{ color: row.accent }}
                          >
                            Подробнее →
                          </span>
                        )}
                      </div>
                    </>
                  )

                  const className =
                    'flex flex-col h-full p-6 border border-line bg-soft transition-all'

                  return row.href ? (
                    <Link
                      key={row.name}
                      href={row.href}
                      className={`${className} hover:border-ink hover:bg-soft`}
                    >
                      {card}
                    </Link>
                  ) : (
                    <div key={row.name} className={className}>
                      {card}
                    </div>
                  )
                })}
              </div>
            </div>
          </section>

          {/* Структура цены */}
          <section className='py-16 sm:py-24 px-4 sm:px-[3vw]'>
            <div className='w-full'>
              <h2 className='text-2xl font-medium mb-4'>
                Из чего складывается цена сайта
              </h2>
              <p className='text-mute mb-10 max-w-2xl leading-relaxed'>
                Примерное распределение бюджета по этапам. Пропорции сдвигаются
                от проекта к проекту: больше интеграций — больше доля
                разработки, есть готовый брендбук — меньше доля дизайна.
              </p>

              <PriceMosaic items={priceStructure} />
            </div>
          </section>

          {/* Сценарии по бюджету */}
          <section className='py-16 sm:py-24 px-4 sm:px-[3vw] bg-white'>
            <div className='w-full'>
              <h2 className='text-2xl font-medium mb-4'>
                С чего начать при разном бюджете
              </h2>
              <p className='text-mute mb-10 max-w-2xl leading-relaxed'>
                Самая частая ошибка — растянуть небольшой бюджет на большой
                сайт. Лучше сделать меньше, но до конца.
              </p>

              <div className='grid sm:grid-cols-3 gap-4'>
                {budgetScenarios.map(item => (
                  <div
                    key={item.budget}
                    className='flex flex-col p-6 border border-line bg-soft'
                  >
                    <div
                      className='text-sm font-semibold mb-3'
                      style={{ color: '#111' }}
                    >
                      {item.budget}
                    </div>
                    <h3 className='text-base font-semibold text-ink mb-3 leading-snug'>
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

          {/* Что входит */}
          <section className='py-16 sm:py-24 px-4 sm:px-[3vw]'>
            <div className='w-full'>
              <h2 className='text-2xl font-medium mb-4'>
                Что входит в работу
              </h2>
              <p className='text-mute mb-10 max-w-2xl leading-relaxed'>
                «Под ключ» означает, что после сдачи сайт работает и вам не
                нужно искать никого ещё. Вот полный список того, что входит в
                базовую цену любого проекта.
              </p>

              <div className='grid sm:grid-cols-2 gap-x-8 gap-y-6'>
                {included.map(item => (
                  <div key={item.title} className='flex gap-3'>
                    <span
                      aria-hidden='true'
                      className='mt-1 shrink-0 text-sm'
                      style={{ color: '#111' }}
                    >
                      ✓
                    </span>
                    <div>
                      <h3 className='text-base font-semibold text-ink mb-1'>
                        {item.title}
                      </h3>
                      <p className='text-sm text-mute leading-relaxed'>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Этапы */}
          <section className='py-16 sm:py-24 px-4 sm:px-[3vw] bg-white'>
            <div className='w-full'>
              <h2 className='text-2xl font-medium mb-4'>
                Этапы разработки — от заявки до запуска
              </h2>
              <p className='text-mute mb-10 max-w-2xl leading-relaxed'>
                Порядок один для всех проектов, меняется только объём внутри
                этапов. Сроки указаны для типового случая, точные — фиксируются
                в договоре.
              </p>

              <ol className='flex flex-col'>
                {stages.map((stage, index) => (
                  <li
                    key={stage.title}
                    className='flex gap-4 sm:gap-5 pb-4 last:pb-0'
                  >
                    {/* Колонка таймлайна: кружок с номером и линия к следующему этапу */}
                    <div className='flex flex-col items-center shrink-0'>
                      <div
                        className='size-10 rounded-full flex items-center justify-center text-sm font-bold bg-ink text-white'
                      >
                        {index + 1}
                      </div>
                      {index < stages.length - 1 && (
                        <span
                          aria-hidden='true'
                          className='w-px flex-1 mt-2 rounded-full'
                          style={{
                            background: `#f5f5f5`
                          }}
                        />
                      )}
                    </div>

                    <div className='flex-1 p-5 border border-line bg-soft'>
                      <div className='flex items-start justify-between gap-3 mb-2'>
                        <h3 className='text-base font-semibold text-ink leading-snug'>
                          {stage.title}
                        </h3>
                        <span
                          className='shrink-0 mt-0.5 px-2.5 py-1 rounded-full text-[11px] whitespace-nowrap border border-ink text-ink'
                        >
                          {stage.time}
                        </span>
                      </div>
                      <p className='text-sm text-mute leading-relaxed'>
                        {stage.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Честные разборы: свёрнуты в аккордеон — заголовки видны сразу, текст по клику и в индексе */}
          <section className='py-16 sm:py-24 px-4 sm:px-[3vw] grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-x-12 gap-y-8'>
            <div>
              <h2 className='text-2xl font-medium mb-3'>
                О чём стоит знать до заказа сайта
              </h2>
              <p className='text-mute max-w-sm'>
                Честные ответы на то, о чём обычно молчат — раскройте то, что
                важно вам
              </p>
            </div>
            <FaqList
              items={[
                ...honestTakes.map(block => ({
                  q: block.title,
                  a: block.paragraphs
                })),
                {
                  // Чек-лист работает и при выборе другого подрядчика
                  q: 'Шесть вопросов, которые стоит задать любому разработчику',
                  a: [
                    'Этот список пригодится, даже если вы выберете не меня. По ответам на эти вопросы обычно сразу видно, с кем вы имеете дело.',
                    ...contractorQuestions.map(
                      (item, i) => `${i + 1}. ${item.q} ${item.why}`
                    )
                  ]
                }
              ]}
            />
          </section>

          {/* Гарантии */}
          <section className='py-16 sm:py-24 px-4 sm:px-[3vw] bg-white'>
            <div className='w-full'>
              <h2 className='text-2xl font-medium mb-4'>
                Гарантии и договор
              </h2>
              <p className='text-mute mb-10 max-w-2xl leading-relaxed'>
                Работаю официально как самозанятый (налог на профессиональный
                доход): договор на каждый проект и чек из «Мой налог» на каждую
                оплату.
              </p>

              <ul className='flex flex-col gap-3 mb-10'>
                {guarantees.map(item => (
                  <li key={item} className='flex gap-3 text-base text-[#333]'>
                    <span
                      aria-hidden='true'
                      className='mt-1 shrink-0 text-sm'
                      style={{ color: '#111' }}
                    >
                      ✓
                    </span>
                    <span className='leading-relaxed'>{item}</span>
                  </li>
                ))}
              </ul>

              <div
                className='p-6 text-sm text-mute leading-relaxed'
                style={{
                  background: '#f5f5f5'
                }}
              >
                <p className='mb-2'>
                  <span className='text-[#333]'>
                    {siteConfig.operator.fullName}
                  </span>
                  , ИНН {siteConfig.operator.inn}
                </p>
                <p className='mb-2'>
                  Зарегистрирован в реестре операторов персональных данных
                  Роскомнадзора, № {siteConfig.rkn.registryNumber}
                </p>
                <p>
                  <Link
                    href={ROUTES.legal}
                    className='underline underline-offset-2 decoration-[#bbb] hover:text-ink transition-colors'
                  >
                    Правовая информация и документы
                  </Link>
                </p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className='py-16 sm:py-24 px-4 sm:px-[3vw]'>
            <div className='w-full'>
              <h2 className='text-2xl font-medium mb-10'>
                Частые вопросы о заказе сайта
              </h2>
              <FaqList items={hubFaq} />
            </div>
          </section>

          {/* Заявка */}
          <section id='zayavka' className='py-16 sm:py-24 px-4 sm:px-[3vw] bg-white'>
            <div className='w-full'>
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
            </div>
          </section>

          {/* Перелинковка */}
          <section className='py-16 sm:py-24 px-4 sm:px-[3vw]'>
            <div className='w-full'>
              <h2 className='text-2xl font-medium mb-8'>
                Разработка по типам сайтов
              </h2>
              <div className='grid sm:grid-cols-2 gap-4 mb-16'>
                {services.map(service => (
                  <Link
                    key={service.slug}
                    href={servicePath(service.slug)}
                    className='group p-6 border border-line bg-soft hover:border-ink hover:bg-soft transition-all'
                  >
                    <h3 className='text-lg font-semibold text-ink mb-2 group-hover:text-mute transition-colors'>
                      {service.h1}
                    </h3>
                    <p className='text-sm text-mute leading-relaxed mb-3'>
                      {service.lead}
                    </p>
                    <span
                      className='text-xs font-medium'
                      style={{ color: service.accent }}
                    >
                      {formatPrice(service.priceFrom)} · {service.duration}
                    </span>
                  </Link>
                ))}
              </div>

              <h2 className='text-2xl font-medium mb-8'>
                Сайты для отраслей
              </h2>
              <div className='grid sm:grid-cols-2 gap-4 mb-16'>
                {niches.map(niche => (
                  <Link
                    key={niche.slug}
                    href={servicePath(niche.slug)}
                    className='group p-6 border border-line bg-soft hover:border-ink hover:bg-soft transition-all'
                  >
                    <h3 className='text-lg font-semibold text-ink mb-2 group-hover:text-mute transition-colors'>
                      {niche.name}
                    </h3>
                    <p className='text-sm text-mute leading-relaxed mb-3'>
                      {niche.purpose}
                    </p>
                    <span
                      className='text-xs font-medium'
                      style={{ color: niche.accent }}
                    >
                      {formatPrice(getNicheService(niche).priceFrom)}
                    </span>
                  </Link>
                ))}
              </div>

              <h2 className='text-2xl font-medium mb-8'>
                Подробнее в статьях
              </h2>
              <div className='grid sm:grid-cols-3 gap-4'>
                {relatedPosts.map(post => (
                  <Link
                    key={post.slug}
                    href={blogPath(post.slug)}
                    className='group p-6 border border-line bg-soft hover:border-ink hover:bg-soft transition-all'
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
            </div>
          </section>
        </div>

      </main>
    </>
  )
}
