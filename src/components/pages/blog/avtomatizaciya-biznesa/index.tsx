import Link from 'next/link'
import BlogBreadcrumbs from '@/components/ui/BlogBreadcrumbs'
import { BLOG_ROUTES, ROUTES, SERVICE_ROUTES } from '@/config/routes'
import { PUBLISHED, URL_PATH } from './constants'
import {
  jsonLd,
  automationBlocks,
  tools,
  steps,
  faq
} from '@/common/data/pages/blog/avtomatizaciya-biznesa'

export function AvtomatizaciyaBiznesaPage() {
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
                Автоматизация
              </span>
              <span className='text-xs px-3 py-1 rounded-full border border-line text-mute'>
                {publishedFormatted}
              </span>
              <span className='text-xs px-3 py-1 rounded-full border border-line text-mute'>
                10 мин чтения
              </span>
            </div>

            <h1 className='display text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02]! mb-8'>
              Автоматизация бизнеса: как убрать рутину и{' '}
              <span className='text-outline'>сосредоточиться на росте</span>
            </h1>

            <p className='text-lg text-mute leading-relaxed'>
              Разбираю, что такое автоматизация бизнес-процессов, что реально
              можно автоматизировать прямо сейчас и с чего начать — даже если у
              вас небольшой бизнес.
            </p>
          </header>

          {/* Тело статьи */}
          <article className='space-y-14 text-[#333] leading-relaxed'>
            {/* Проблема */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Почему рутина убивает рост
              </h2>
              <p className='mb-4'>
                Типичный день предпринимателя: утром проверить входящие заявки,
                ответить на одни и те же вопросы в мессенджерах, вручную
                перенести данные из одной таблицы в другую, напомнить клиенту об
                оплате, составить отчёт. И это ещё до того, как вы занялись
                чем-то, что реально двигает бизнес.
              </p>
              <p className='mb-6'>
                Владельцы малого и среднего бизнеса тратят{' '}
                <strong className='text-ink'>от 4 до 6 часов в день</strong> на
                задачи, которые можно автоматизировать. Это половина рабочего
                дня — не на стратегию, не на клиентов, не на продукт.
              </p>
              <div
                className='p-5'
                style={{
                  background: '#f5f5f5'
                }}
              >
                <p className='text-ink font-medium leading-relaxed'>
                  Автоматизация — это не про то, чтобы заменить людей. Это про
                  то, чтобы люди делали то, что требует их участия, а машины —
                  всё остальное.
                </p>
              </div>
            </section>

            {/* Что такое автоматизация */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Что такое автоматизация бизнес-процессов
              </h2>
              <p className='mb-4'>
                Автоматизация бизнес-процессов — это перенос повторяющихся задач
                с человека на программу. Вместо того чтобы кто-то вручную
                копировал данные из формы в CRM, программа делает это за
                секунду. Вместо менеджера, который отвечает на «сколько стоит» в
                час ночи, —{' '}
                <Link
                  href={BLOG_ROUTES.telegramBotyDlyaBiznesa}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  Telegram-бот для бизнеса
                </Link>
                , который ответит за 3 секунды.
              </p>
              <p>
                Главный принцип: если задача выполняется по одному и тому же
                алгоритму больше двух раз — её можно и нужно автоматизировать.
              </p>
            </section>

            {/* Что автоматизировать */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-6'>
                Что можно автоматизировать прямо сейчас
              </h2>
              <div className='space-y-4'>
                {automationBlocks.map(block => (
                  <div
                    key={block.title}
                    className='p-6'
                    style={{ background: '#f5f5f5' }}
                  >
                    <div className='flex items-center gap-3 mb-4'>
                      <span className='text-2xl'>{block.icon}</span>
                      <h3 className='text-base font-semibold text-ink'>
                        {block.title}
                      </h3>
                    </div>
                    <ul className='space-y-2'>
                      {block.items.map(item => (
                        <li
                          key={item}
                          className='flex items-start gap-2 text-sm'
                        >
                          <span className='text-ink mt-0.5 shrink-0'>→</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Инструменты */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Инструменты автоматизации
              </h2>
              <p className='mb-6'>
                Хорошая новость: большинство сценариев не требует написания кода
                с нуля. Есть готовые инструменты для разного уровня сложности. А
                если процессу нужна своя система с личным кабинетом, ролями и
                интеграциями, это уже{' '}
                <Link
                  href={SERVICE_ROUTES.webApp}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  разработка веб-приложения на заказ
                </Link>
                .
              </p>
              <div className='grid sm:grid-cols-2 gap-4'>
                {tools.map(tool => (
                  <div
                    key={tool.name}
                    className='p-5'
                    style={{ background: '#f5f5f5' }}
                  >
                    <div className='flex items-start justify-between gap-2 mb-2'>
                      <h3 className='font-semibold text-ink'>{tool.name}</h3>
                      <span
                        className='text-xs px-2 py-0.5 rounded-full shrink-0'
                        style={{
                          background: '#f5f5f5',
                          color: '#111'
                        }}
                      >
                        {tool.level}
                      </span>
                    </div>
                    <p className='text-sm text-mute leading-relaxed'>
                      {tool.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Inline CTA */}
            <div
              className='flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5'
              style={{
                background: '#f5f5f5'
              }}
            >
              <div className='flex-1'>
                <p className='font-semibold text-ink mb-1'>
                  Не знаете, с чего начать автоматизацию?
                </p>
                <p className='text-sm text-mute'>
                  Напишите мне — разберём вашу задачу и найдём решение.
                  Бесплатно.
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

            {/* Как начать */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-6'>
                Как начать: 3 шага
              </h2>
              <div className='space-y-5'>
                {steps.map(step => (
                  <div key={step.n} className='flex gap-5'>
                    <div
                      className='shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white'
                      style={{
                        background: '#111'
                      }}
                    >
                      {step.n}
                    </div>
                    <div>
                      <h3 className='font-semibold text-ink mb-1'>
                        {step.title}
                      </h3>
                      <p className='text-sm text-mute leading-relaxed'>
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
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

          {/* CTA */}
          <div
            className='mt-16 p-8 sm:p-10 text-center'
            style={{
              background: '#f5f5f5'
            }}
          >
            <h2 className='text-2xl font-medium text-ink mb-3'>
              Хотите автоматизировать свой бизнес?
            </h2>
            <p className='text-mute mb-8 max-w-md mx-auto'>
              Разберём ваши процессы, найдём точки роста и предложим конкретное
              решение — бесплатно.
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
          <div className='mt-12 pt-8 border-t border-line'>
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
          </div>
        </div>
      </main>
    </>
  )
}
