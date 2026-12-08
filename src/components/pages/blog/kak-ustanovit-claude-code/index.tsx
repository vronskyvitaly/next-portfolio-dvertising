import Link from 'next/link'
import ArticleSummary from '@/components/sections/shared/ArticleSummary'
import ArticlePrices from '@/components/sections/shared/ArticlePrices'
import BlogBreadcrumbs from '@/components/ui/BlogBreadcrumbs'
import { BLOG_ROUTES, ROUTES } from '@/config/routes'
import { PUBLISHED, URL_PATH, MODIFIED } from './constants'
import {
  jsonLd,
  faq,
  summary,
  priceServices,
  articleOffer
} from '@/common/data/pages/blog/kak-ustanovit-claude-code'

export function KakUstanovitClaudeCodePage() {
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

          {/* Шапка */}
          <header className='mb-12'>
            <div className='flex flex-wrap gap-2 mb-6'>
              <span
                className='text-xs px-3 py-1 rounded-full'
                style={{ background: '#f5f5f5', color: '#111' }}
              >
                Инструменты
              </span>
              <span className='text-xs px-3 py-1 rounded-full border border-line text-mute'>
                {publishedFormatted}
              </span>
              <span className='text-xs px-3 py-1 rounded-full border border-line text-mute'>
                7 мин чтения
              </span>
            </div>

            <h1 className='display text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02]! mb-8'>
              Как установить Claude Code{' '}
              <span className='text-outline'>и начать работать</span>
            </h1>

            <p className='text-lg text-mute leading-relaxed'>
              Простая инструкция для тех, кто слышал про Claude Code, но не
              знает с чего начать. Никакого сложного языка — только шаги и
              результат.
            </p>
          </header>

          <ArticleSummary points={summary} modified={MODIFIED} />

          <article className='space-y-14 text-[#333] leading-relaxed'>
            {/* Что это такое */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Что такое Claude Code простыми словами
              </h2>
              <p className='mb-4'>
                Представьте, что у вас есть очень умный помощник, которому можно
                написать на русском:{' '}
                <em className='text-[#333]'>«создай мне таблицу с данными»</em>,{' '}
                <em className='text-[#333]'>«найди ошибку в этом коде»</em> или{' '}
                <em className='text-[#333]'>
                  «переименуй все файлы в папке по порядку»
                </em>{' '}
                — и он просто это сделает.
              </p>
              <p className='mb-4'>
                Claude Code — это ИИ-помощник от Anthropic, который работает
                прямо в вашем компьютере через терминал (командную строку). В
                отличие от обычного чата в браузере, он видит ваши файлы и
                папки, может их редактировать, создавать новые, запускать
                программы.
              </p>
              <div
                className='p-5'
                style={{
                  background: '#f5f5f5'
                }}
              >
                <p className='text-ink font-medium leading-relaxed'>
                  Вы просто пишете задачу на человеческом языке — Claude Code
                  сам разбирается, какие команды нужно выполнить, и делает это
                  за вас.
                </p>
              </div>
            </section>

            {/* Что нужно */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Что нужно перед установкой
              </h2>
              <div className='space-y-3'>
                {[
                  {
                    icon: '💻',
                    title: 'Компьютер',
                    desc: 'Mac, Windows или Linux. Работает на всех трёх.'
                  },
                  {
                    icon: '🔑',
                    title: 'Аккаунт Anthropic',
                    desc: 'Регистрация бесплатна на claude.ai. Для работы понадобится подписка Claude Pro ($20/мес) или API-ключ.'
                  },
                  {
                    icon: '📦',
                    title: 'Node.js версии 18 или выше',
                    desc: 'Это среда, в которой работает Claude Code. Скачивается бесплатно с nodejs.org — один раз и навсегда.'
                  }
                ].map(item => (
                  <div
                    key={item.title}
                    className='flex gap-4 p-4'
                    style={{ background: '#f5f5f5' }}
                  >
                    <span className='text-2xl shrink-0'>{item.icon}</span>
                    <div>
                      <p className='font-semibold text-ink mb-0.5'>
                        {item.title}
                      </p>
                      <p className='text-sm text-mute'>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Установка */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-2'>
                Установка — шаг за шагом
              </h2>
              <p className='text-mute mb-6'>
                Выберите свою операционную систему:
              </p>

              {/* Mac */}
              <div className='mb-6'>
                <h3 className='text-lg font-semibold text-ink mb-3 flex items-center gap-2'>
                  <span>🍎</span> Mac (рекомендуется)
                </h3>
                <p className='text-sm text-mute mb-3'>
                  Откройте приложение{' '}
                  <strong className='text-[#333]'>Терминал</strong> (найдите
                  через Spotlight — ⌘+Пробел, напишите «Терминал»). Вставьте эту
                  команду и нажмите Enter:
                </p>
                <div
                  className='p-4 rounded-xl font-mono text-sm text-white overflow-x-auto'
                  style={{
                    background: '#111',
                    border: '1px solid #e5e5e5'
                  }}
                >
                  curl -fsSL https://claude.ai/install.sh | bash
                </div>
                <p className='text-sm text-mute mt-2'>
                  Или через Homebrew, если он у вас установлен:
                </p>
                <div
                  className='p-4 rounded-xl font-mono text-sm text-white overflow-x-auto mt-2'
                  style={{
                    background: '#111',
                    border: '1px solid #e5e5e5'
                  }}
                >
                  brew install --cask claude-code
                </div>
              </div>

              {/* Windows */}
              <div className='mb-6'>
                <h3 className='text-lg font-semibold text-ink mb-3 flex items-center gap-2'>
                  <span>🪟</span> Windows (рекомендуется)
                </h3>
                <p className='text-sm text-mute mb-3'>
                  Откройте <strong className='text-[#333]'>PowerShell</strong>{' '}
                  от имени администратора (правая кнопка на меню Пуск → «Windows
                  PowerShell (администратор)»). Вставьте и нажмите Enter:
                </p>
                <div
                  className='p-4 rounded-xl font-mono text-sm text-white overflow-x-auto'
                  style={{
                    background: '#111',
                    border: '1px solid #e5e5e5'
                  }}
                >
                  irm https://claude.ai/install.ps1 | iex
                </div>
                <p className='text-sm text-mute mt-2'>Или через WinGet:</p>
                <div
                  className='p-4 rounded-xl font-mono text-sm text-white overflow-x-auto mt-2'
                  style={{
                    background: '#111',
                    border: '1px solid #e5e5e5'
                  }}
                >
                  winget install Anthropic.ClaudeCode
                </div>
              </div>

              {/* Linux */}
              <div className='mb-6'>
                <h3 className='text-lg font-semibold text-ink mb-3 flex items-center gap-2'>
                  <span>🐧</span> Linux
                </h3>
                <p className='text-sm text-mute mb-3'>
                  Откройте терминал и выполните:
                </p>
                <div
                  className='p-4 rounded-xl font-mono text-sm text-white overflow-x-auto'
                  style={{
                    background: '#111',
                    border: '1px solid #e5e5e5'
                  }}
                >
                  curl -fsSL https://claude.ai/install.sh | bash
                </div>
              </div>

              <div
                className='p-4 text-sm'
                style={{
                  background: '#f5f5f5'
                }}
              >
                <p className='text-ink'>
                  💡 После установки закройте терминал и откройте заново — чтобы
                  изменения вступили в силу.
                </p>
              </div>
            </section>

            {/* Первый запуск */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Первый запуск
              </h2>
              <div className='space-y-5'>
                {[
                  {
                    n: '01',
                    title: 'Откройте терминал и перейдите в папку с проектом',
                    desc: (
                      <>
                        Напишите{' '}
                        <code
                          className='px-1.5 py-0.5 rounded text-xs font-mono'
                          style={{
                            background: '#f5f5f5',
                            color: '#111'
                          }}
                        >
                          cd путь/к/папке
                        </code>{' '}
                        или просто перетащите папку на иконку терминала — он сам
                        откроется в нужном месте. Можно запустить и без папки —
                        Claude Code будет работать в текущей директории.
                      </>
                    )
                  },
                  {
                    n: '02',
                    title: 'Введите команду claude',
                    desc: (
                      <>
                        Напишите в терминале{' '}
                        <code
                          className='px-1.5 py-0.5 rounded text-xs font-mono'
                          style={{
                            background: '#f5f5f5',
                            color: '#111'
                          }}
                        >
                          claude
                        </code>{' '}
                        и нажмите Enter. При первом запуске он попросит войти в
                        аккаунт Anthropic — следуйте инструкциям на экране.
                      </>
                    )
                  },
                  {
                    n: '03',
                    title: 'Напишите первую задачу',
                    desc: 'Появится строка для ввода. Пишите задачу на русском — как обычному человеку. Claude Code прочитает папку, разберётся в контексте и начнёт помогать.'
                  }
                ].map(step => (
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

            {/* Inline CTA */}
            <div
              className='flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5'
              style={{
                background: '#f5f5f5'
              }}
            >
              <div className='flex-1'>
                <p className='font-semibold text-ink mb-1'>
                  Что-то пошло не так при установке?
                </p>
                <p className='text-sm text-mute'>
                  Напишите мне — помогу разобраться быстро и без лишних слов.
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

            {/* Примеры */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Что можно попросить — примеры
              </h2>
              <p className='mb-6'>
                Просто пишите задачу в свободной форме — от правки файлов до{' '}
                <Link
                  href={BLOG_ROUTES.bitrix24IClaudeAvtomatizaciyaCrm}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  интеграции Claude с CRM Bitrix24
                </Link>
                . Вот несколько примеров того, что Claude Code умеет делать:
              </p>
              <div className='space-y-3'>
                {[
                  {
                    ask: 'Объясни, что делает этот код',
                    result: 'Читает файлы в папке и объясняет простыми словами'
                  },
                  {
                    ask: 'Найди все ошибки и исправь их',
                    result:
                      'Находит баги, показывает что именно менять, спрашивает разрешения'
                  },
                  {
                    ask: 'Создай README файл для этого проекта',
                    result: 'Изучает папку и пишет описание автоматически'
                  },
                  {
                    ask: 'Переименуй все картинки в формат photo-001, photo-002...',
                    result: 'Выполняет переименование всех файлов по шаблону'
                  },
                  {
                    ask: 'Сделай коммит с понятным описанием изменений',
                    result: 'Анализирует изменения и создаёт git-коммит'
                  }
                ].map(ex => (
                  <div
                    key={ex.ask}
                    className='p-4'
                    style={{ background: '#f5f5f5' }}
                  >
                    <p className='text-sm font-mono text-ink mb-1'>
                      &gt; {ex.ask}
                    </p>
                    <p className='text-xs text-mute'>→ {ex.result}</p>
                  </div>
                ))}
              </div>
            </section>

            <ArticlePrices services={priceServices} offer={articleOffer} />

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
              Нужна помощь с настройкой или автоматизацией?
            </h2>
            <p className='text-mute mb-8 max-w-md mx-auto'>
              Помогу настроить Claude Code под ваши задачи или автоматизировать
              бизнес-процессы с нуля.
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
