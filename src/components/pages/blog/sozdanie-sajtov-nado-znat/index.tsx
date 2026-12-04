import Link from 'next/link'
import BlogBreadcrumbs from '@/components/ui/BlogBreadcrumbs'
import { BLOG_ROUTES, ROUTES, SERVICE_ROUTES } from '@/config/routes'
import { PUBLISHED, URL_PATH } from './constants'
import {
  jsonLd,
  misconceptions,
  professionalKnowledge,
  diffTable,
  faq
} from '@/common/data/pages/blog/sozdanie-sajtov-nado-znat'

export function SozdanieSajtovNadoZnatPage() {
  const publishedFormatted = new Date(PUBLISHED).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <div className='max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16'>
          <BlogBreadcrumbs path={URL_PATH} />

          {/* Шапка статьи */}
          <header className='mb-12'>
            <div className='flex flex-wrap gap-2 mb-6'>
              <span
                className='text-xs px-3 py-1 rounded-full'
                style={{ background: '#f5f5f5', color: '#111' }}
              >
                Разработка
              </span>
              <span className='text-xs px-3 py-1 rounded-full border border-line text-mute'>
                {publishedFormatted}
              </span>
              <span className='text-xs px-3 py-1 rounded-full border border-line text-mute'>
                12 мин чтения
              </span>
            </div>

            <h1 className='display text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02]! mb-8'>
              Создать сайт сейчас{' '}
              <span className='text-outline'>легко. Но это ещё не сайт.</span>
            </h1>

            <p className='text-lg text-mute leading-relaxed'>
              No-code платформы, ИИ-конструкторы и шаблоны сделали создание
              сайта доступным каждому. Но между «сделал сайт» и «сайт работает»
              — пропасть. Разбираю, что именно нужно знать, чтобы сайт реально
              приносил клиентов.
            </p>
          </header>

          <article className='space-y-14 text-[#333] leading-relaxed'>
            {/* Хук — проблема */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Каждый второй владелец малого бизнеса сделал сайт сам. И почти
                никто не знает, почему он не работает.
              </h2>
              <p className='mb-4'>
                В 2020 году сделать сайт самостоятельно было подвигом. Нужно
                было знать HTML, хотя бы немного CSS, разобраться с хостингом. В
                2026-м — это дело пары часов: выбрал шаблон в Tilda, подключил
                домен, написал текст. Готово.
              </p>
              <p className='mb-4'>
                Только потом оказывается, что в Google этот сайт не найти. Что
                он грузится 7 секунд на мобильном. Что форма обратной связи
                ломается в Safari. Что через три месяца с него пришло ноль
                заявок.
              </p>
              <p className='mb-6'>
                Я работаю с клиентами, у которых уже есть сайт — и первое, что я
                делаю, это технический аудит. В 80% случаев проблемы одни и те
                же: сделано красиво, но не оптимизировано ни под один реальный
                запрос пользователя.
              </p>
              <div
                className='p-5'
                style={{
                  background: '#f5f5f5'
                }}
              >
                <p className='text-ink font-medium leading-relaxed'>
                  Проблема не в том, что конструкторы плохие. Проблема в том,
                  что они дают молоток, но не объясняют архитектуру. Можно
                  построить дом с молотком — но только если знаешь, что строишь.
                </p>
              </div>
            </section>

            {/* Почему кажется легко */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Почему создавать сайты сейчас действительно легко
              </h2>
              <p className='mb-4'>
                Это не ирония — инструменты правда стали мощными. Вот что
                изменилось за последние пять лет:
              </p>
              <div className='space-y-3 mb-6'>
                {[
                  {
                    title: 'No-code конструкторы',
                    desc: 'Tilda, Webflow, Wix, Readymag — визуальные редакторы с готовыми блоками. Дизайн без единой строки кода.'
                  },
                  {
                    title: 'ИИ-генераторы сайтов',
                    desc: 'Описываешь бизнес текстом — сайт генерируется за минуту. Framer AI, Wix ADI, Durable и десятки других.'
                  },
                  {
                    title: 'Шаблонные решения',
                    desc: 'WordPress с премиум-темой, Shopify для магазина — установил, наполнил контентом, запустил.'
                  },
                  {
                    title: 'Хостинг как сервис',
                    desc: 'Vercel, Netlify, Timeweb Cloud — деплой в один клик. Не нужно разбираться с сервером.'
                  }
                ].map(item => (
                  <div
                    key={item.title}
                    className='flex gap-4 p-4'
                    style={{ background: '#f5f5f5' }}
                  >
                    <span className='text-ink mt-0.5 shrink-0 font-bold'>
                      →
                    </span>
                    <div>
                      <p className='font-semibold text-ink mb-0.5'>
                        {item.title}
                      </p>
                      <p className='text-sm text-mute'>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p>
                Всё это работает. Можно быстро получить приличный внешний вид.
                Но внешний вид — это меньше трети того, что делает сайт{' '}
                <Link
                  href={BLOG_ROUTES.zachemBiznesuSajt}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  рабочим инструментом для бизнеса
                </Link>
                .
              </p>
            </section>

            {/* Мифы */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                4 заблуждения, из-за которых сайты не работают
              </h2>
              <p className='mb-6'>
                Вот самые частые ошибки, которые я вижу у клиентов, пришедших с
                «уже готовым» сайтом:
              </p>
              <div className='space-y-4'>
                {misconceptions.map(item => (
                  <div
                    key={item.myth}
                    className='p-5'
                    style={{ background: '#f5f5f5' }}
                  >
                    <p className='font-semibold text-ink mb-2'>
                      <span className='text-red-600 mr-2'>✗</span>
                      {item.myth}
                    </p>
                    <p className='text-sm text-mute leading-relaxed'>
                      {item.reality}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Что реально важно знать */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Что нужно знать, чтобы сайт работал
              </h2>
              <p className='mb-8'>
                <Link
                  href={ROUTES.services}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  Профессиональная разработка сайтов
                </Link>{' '}
                — это не про «написать красивый код». Это про знания в четырёх
                ключевых областях, каждая из которых влияет на результат:
              </p>
              <div className='space-y-6'>
                {professionalKnowledge.map(area => (
                  <div
                    key={area.area}
                    className='p-6'
                    style={{
                      background: area.color,
                      border: `1px solid ${area.borderColor}`
                    }}
                  >
                    <div className='flex items-center gap-3 mb-4'>
                      <span className='text-2xl'>{area.icon}</span>
                      <h3
                        className='text-lg font-semibold'
                        style={{ color: area.textColor }}
                      >
                        {area.area}
                      </h3>
                    </div>
                    <ul className='space-y-2'>
                      {area.details.map(detail => (
                        <li
                          key={detail}
                          className='flex items-start gap-2 text-sm text-[#333]'
                        >
                          <span
                            className='mt-0.5 shrink-0'
                            style={{ color: area.textColor }}
                          >
                            →
                          </span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Таблица сравнения */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Конструктор vs профессиональная разработка: честное сравнение
              </h2>
              <p className='mb-6'>
                Я не против конструкторов — они решают свои задачи. Но вот как
                выглядит реальное сравнение по критериям, которые влияют на
                бизнес, будь то{' '}
                <Link
                  href={SERVICE_ROUTES.lending}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  лендинг
                </Link>{' '}
                или{' '}
                <Link
                  href={SERVICE_ROUTES.corporate}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  корпоративный сайт
                </Link>
                :
              </p>
              <div className='overflow-x-auto'>
                <table className='w-full text-sm'>
                  <thead>
                    <tr
                      className='text-left'
                      style={{
                        borderBottom: '1px solid #e5e5e5'
                      }}
                    >
                      <th className='py-3 pr-4 text-mute font-medium w-32'>
                        Критерий
                      </th>
                      <th className='py-3 pr-4 text-mute font-medium'>
                        Конструктор
                      </th>
                      <th className='py-3 text-mute font-medium'>
                        Профессионал
                      </th>
                    </tr>
                  </thead>
                  <tbody className='divide-y divide-line'>
                    {diffTable.map(row => (
                      <tr key={row.aspect}>
                        <td className='py-4 pr-4 font-medium text-ink align-top'>
                          {row.aspect}
                        </td>
                        <td className='py-4 pr-4 text-mute align-top'>
                          {row.constructor}
                        </td>
                        <td className='py-4 text-[#333] align-top'>
                          {row.professional}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Inline CTA 1 */}
            <div
              className='flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5'
              style={{
                background: '#f5f5f5'
              }}
            >
              <div className='flex-1'>
                <p className='font-semibold text-ink mb-1'>
                  Хотите знать, насколько хорошо работает ваш текущий сайт?
                </p>
                <p className='text-sm text-mute'>
                  Сделаю быстрый технический аудит — бесплатно. Скажу честно,
                  что мешает приносить клиентов.
                </p>
              </div>
              <a
                href='https://t.me/vitalyvronsky'
                target='_blank'
                rel='noopener noreferrer'
                className='shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all whitespace-nowrap'
                style={{
                  background: '#111'
                }}
              >
                Написать →
              </a>
            </div>

            {/* Реальные примеры что ломается */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Что реально ломается — из практики
              </h2>
              <p className='mb-6'>
                Вот конкретные проблемы, которые я регулярно нахожу при аудите
                сайтов клиентов. Ни одна из них не была очевидна владельцам до
                того, как я их показал.
              </p>
              <div className='space-y-4'>
                {[
                  {
                    problem: 'Сайт не в Google из-за одной строки в robots.txt',
                    detail:
                      'Разработчик поставил «Disallow: /» для тестового окружения и забыл убрать. Сайт проработал 8 месяцев — ни одного перехода из поиска.'
                  },
                  {
                    problem: 'Форма теряет заявки',
                    detail:
                      'Форма отправлялась, но письма попадали в спам. Клиент думал, что сайт не работает. На самом деле — проблема с SPF/DKIM записями домена.'
                  },
                  {
                    problem: 'Сайт грузится 11 секунд на мобильном',
                    detail:
                      'Картинки в 4K разрешении без оптимизации, тяжёлые шрифты без предзагрузки, три аналитических скрипта блокировали рендеринг. PageSpeed: 23/100.'
                  },
                  {
                    problem: 'Все страницы конкурируют за один запрос',
                    detail:
                      'Шесть страниц сайта были оптимизированы под одно и то же ключевое слово. Google не знал, какую показывать — и не показывал ни одну.'
                  },
                  {
                    problem: 'Сертификат SSL истёк',
                    detail:
                      'Автопродление не работало. Браузеры показывали предупреждение «Небезопасный сайт». Конверсия упала вдвое — пока владелец не написал мне.'
                  }
                ].map(ex => (
                  <div
                    key={ex.problem}
                    className='p-5'
                    style={{ background: '#f5f5f5' }}
                  >
                    <p className='font-semibold text-ink mb-1.5'>
                      <span className='text-red-600 mr-2'>⚠</span>
                      {ex.problem}
                    </p>
                    <p className='text-sm text-mute leading-relaxed'>
                      {ex.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Когда конструктор ок, а когда нет */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Когда конструктора достаточно, а когда нет
              </h2>
              <p className='mb-6'>
                Я за честный ответ, а не за продажу своих услуг там, где они не
                нужны. Вот моё мнение:
              </p>
              <div className='grid sm:grid-cols-2 gap-4'>
                <div
                  className='p-5'
                  style={{
                    background: '#f5f5f5'
                  }}
                >
                  <h3 className='font-semibold text-ink mb-3'>
                    Конструктор подойдёт, если:
                  </h3>
                  <ul className='space-y-2 text-sm text-mute'>
                    {[
                      'Тест гипотезы или MVP — быстро и дёшево',
                      'Личная визитка с контактами',
                      'Лендинг для рекламной кампании (не SEO)',
                      'Бюджет ограничен, и лучше что-то, чем ничего',
                      'Сайт-событие на 1–2 месяца'
                    ].map(item => (
                      <li key={item} className='flex items-start gap-2'>
                        <span className='text-ink mt-0.5 shrink-0'>✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  className='p-5'
                  style={{
                    background: '#f5f5f5'
                  }}
                >
                  <h3 className='font-semibold text-red-600 mb-3'>
                    Нужен разработчик, если:
                  </h3>
                  <ul className='space-y-2 text-sm text-mute'>
                    {[
                      'Сайт должен приносить клиентов из Google/Яндекс',
                      'Нужна уникальная функциональность или интеграции',
                      'Важны скорость и Core Web Vitals',
                      'Работаете с персональными данными клиентов',
                      'Планируете развивать сайт годами'
                    ].map(item => (
                      <li key={item} className='flex items-start gap-2'>
                        <span className='text-red-600 mt-0.5 shrink-0'>✗</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-6'>
                Частые вопросы
              </h2>
              <div className='space-y-4'>
                {faq.map(item => (
                  <div
                    key={item.q}
                    className='p-5'
                    style={{ background: '#f5f5f5' }}
                  >
                    <h3 className='font-semibold text-ink mb-2'>{item.q}</h3>
                    <p className='text-sm text-mute leading-relaxed'>
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </article>

          {/* Итог */}
          <div
            className='mt-14 p-6'
            style={{
              background: '#f5f5f5'
            }}
          >
            <h2 className='text-xl font-bold text-ink mb-3'>Итог</h2>
            <p className='text-mute leading-relaxed text-sm'>
              Создать сайт сейчас действительно просто. Но «сделал сайт» и «сайт
              работает» — это разные вещи. Конструктор даёт инструмент.
              Профессиональные знания — HTML-семантику, оптимизацию скорости,
              техническое SEO, безопасность, UX — никто не отменял. Они просто
              теперь нужны не для того, чтобы запустить сайт, а для того, чтобы
              он был заметен, быстр и конвертировал посетителей в клиентов.
            </p>
          </div>

          {/* CTA */}
          <div
            className='mt-10 p-8 sm:p-10 text-center'
            style={{
              background: '#f5f5f5'
            }}
          >
            <h2 className='text-2xl font-medium text-ink mb-3'>
              Нужен сайт, который реально работает?
            </h2>
            <p className='text-mute mb-8 max-w-md mx-auto'>
              Разрабатываю сайты и веб-приложения с фокусом на скорость, SEO и
              конверсию. Начнём с бесплатного аудита вашей текущей ситуации —
              даже если сайта ещё нет.
            </p>
            <a
              href='https://t.me/vitalyvronsky'
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all'
              style={{
                background: '#111'
              }}
            >
              Написать в Telegram →
            </a>
          </div>

          {/* Нижняя навигация */}
          <div className='mt-12 pt-8 border-t border-line flex flex-wrap gap-6'>
            <Link
              href={ROUTES.home}
              className='inline-flex items-center gap-2 text-sm text-mute hover:text-ink transition-colors'
            >
              <svg width='16' height='16' viewBox='0 0 16 16' fill='none'>
                <path
                  d='M10 12L6 8l4-4'
                  stroke='currentColor'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
              На главную
            </Link>
            <Link
              href={BLOG_ROUTES.avtomatizaciyaBiznesa}
              className='inline-flex items-center gap-2 text-sm text-mute hover:text-ink transition-colors'
            >
              Читать: автоматизация бизнеса
              <svg width='16' height='16' viewBox='0 0 16 16' fill='none'>
                <path
                  d='M6 4l4 4-4 4'
                  stroke='currentColor'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}
