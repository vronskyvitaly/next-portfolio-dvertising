import Link from 'next/link'
import ArticleSummary from '@/components/sections/shared/ArticleSummary'
import ArticlePrices from '@/components/sections/shared/ArticlePrices'
import BlogBreadcrumbs from '@/components/ui/BlogBreadcrumbs'
import { BLOG_ROUTES, ROUTES, SERVICE_ROUTES } from '@/config/routes'
import { PUBLISHED, URL_PATH, MODIFIED } from './constants'
import {
  jsonLd,
  methods,
  startSteps,
  faq,
  summary,
  priceServices,
  articleOffer
} from '@/common/data/pages/blog/bitrix24-i-claude-avtomatizaciya-crm'

export function Bitrix24IClaudeAvtomatizaciyaCrmPage() {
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
                Автоматизация CRM
              </span>
              <span className='text-xs px-3 py-1 rounded-full border border-line text-mute'>
                {publishedFormatted}
              </span>
              <span className='text-xs px-3 py-1 rounded-full border border-line text-mute'>
                9 мин чтения
              </span>
            </div>

            <h1 className='display text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02]! mb-8'>
              Bitrix24 и Claude: CRM работает{' '}
              <span className='text-outline'>сама</span>
            </h1>

            <p className='text-lg text-mute leading-relaxed'>
              Разбираю три способа подключить Claude к Bitrix24 — от
              десятиминутного MCP-сервера до кастомных интеграций на Claude Code
              и генерации внутренних интерфейсов через Claude Design.
            </p>
          </header>

          <ArticleSummary points={summary} modified={MODIFIED} />

          {/* Тело статьи */}
          <article className='space-y-14 text-[#333] leading-relaxed'>
            {/* Зачем Claude + Bitrix24 */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Зачем вообще Claude + Bitrix24
              </h2>
              <p className='mb-4'>
                Менеджеры по продажам тратят{' '}
                <strong className='text-ink'>2–3 часа в день</strong> на ручной
                ввод данных в CRM: создают сделки, переносят контакты, пишут
                комментарии к звонкам, обновляют статусы. Это не их работа — это
                операционный балласт, который съедает время, которое должно идти
                на продажи.
              </p>
              <p className='mb-6'>
                Claude — языковая модель, которая умеет читать задачи на русском
                и выполнять их через API. Когда её подключают к Bitrix24, она
                начинает понимать команды вроде «создай сделку на 200 000 ₽ для
                ООО Альфа, статус — Переговоры» и сразу выполняет их без участия
                менеджера.
              </p>
              <div
                className='p-5'
                style={{
                  background: '#f5f5f5'
                }}
              >
                <p className='text-ink font-medium leading-relaxed'>
                  Не «ИИ-консультант, который советует». А инструмент, который
                  делает — прямо в вашей CRM, прямо сейчас.
                </p>
              </div>
            </section>

            {/* Три способа */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-2'>
                Три способа подключить Claude к Bitrix24
              </h2>
              <p className='text-mute mb-6 text-sm'>
                Выбор зависит от задачи и технической подготовки команды
              </p>
              <div className='grid sm:grid-cols-3 gap-4 mb-8'>
                {methods.map(m => (
                  <div
                    key={m.n}
                    className='p-5 flex flex-col gap-3'
                    style={{ background: '#f5f5f5' }}
                  >
                    <span className='text-2xl'>{m.icon}</span>
                    <div>
                      <p className='text-xs text-ink font-mono mb-1'>
                        {m.label}
                      </p>
                      <p className='text-sm font-semibold text-ink leading-snug'>
                        {m.title}
                      </p>
                    </div>
                    <p className='text-xs text-mute leading-relaxed'>
                      {m.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Способ 1 — MCP */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Способ 1: MCP-сервер — 10 минут без кода
              </h2>
              <p className='mb-4'>
                MCP (Model Context Protocol) — открытый стандарт от Anthropic,
                который позволяет Claude подключаться к внешним системам как к
                инструментам. Bitrix24 поддерживает MCP официально — описание
                есть в документации{' '}
                <span className='text-ink font-mono text-sm'>
                  apidocs.bitrix24.ru/ai-tools/mcp.html
                </span>
                .
              </p>
              <p className='mb-6'>
                Также существует популярный сторонний пакет{' '}
                <span className='text-ink font-mono text-sm'>
                  bit2beat/bitrix24-mcp
                </span>{' '}
                — он покрывает сделки, лиды, контакты, задачи, диск, уведомления
                и регулярно обновляется.
              </p>

              <div className='p-5 mb-6' style={{ background: '#f5f5f5' }}>
                <p className='text-xs uppercase tracking-widest text-mute mb-3 font-mono'>
                  Пример диалога с Claude после подключения MCP
                </p>
                <div className='space-y-3'>
                  <div className='flex gap-3 items-start'>
                    <span
                      className='shrink-0 text-xs px-2 py-0.5 rounded font-mono'
                      style={{
                        background: '#f5f5f5',
                        color: '#111'
                      }}
                    >
                      вы
                    </span>
                    <p className='text-sm text-[#333]'>
                      Создай сделку «Редизайн сайта» на 500 000 ₽ для контакта
                      Иван Петров, стадия — Переговоры.
                    </p>
                  </div>
                  <div className='flex gap-3 items-start'>
                    <span
                      className='shrink-0 text-xs px-2 py-0.5 rounded font-mono'
                      style={{
                        background: '#f5f5f5',
                        color: '#111'
                      }}
                    >
                      claude
                    </span>
                    <p className='text-sm text-mute'>
                      Сделка создана. ID: 1842. Контакт Иван Петров привязан.
                      Стадия: Переговоры. Сумма: 500 000 ₽. Открыть в Bitrix24?
                    </p>
                  </div>
                </div>
              </div>

              <p className='text-sm text-mute'>
                После подключения MCP-сервера менеджер диктует задачи Claude
                голосом или текстом — без форм, без кликов по меню.
              </p>
            </section>

            {/* Способ 2 — Claude Code */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Способ 2: Claude Code + REST API Bitrix24
              </h2>
              <p className='mb-4'>
                <Link
                  href={BLOG_ROUTES.kakUstanovitClaudeCode}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  Claude Code
                </Link>{' '}
                — CLI-инструмент от Anthropic для разработки. Вы описываете
                задачу на русском языке, он пишет код, тестирует и
                разворачивает. Для интеграции с Bitrix24 через REST API это
                означает: один разговор с Claude Code — готовый рабочий скрипт.
              </p>
              <p className='mb-6'>
                Типичные сценарии: входящая заявка с сайта автоматически
                становится лидом в CRM, Telegram-бот создаёт сделку по сообщению
                клиента, Google Sheets синхронизируется с контактами Bitrix24.
              </p>

              <div className='space-y-4'>
                {[
                  {
                    scenario: 'Сайт → CRM',
                    desc: 'Форма заявки на сайте через webhook создаёт лид в Bitrix24 с UTM-метками и источником. Менеджер получает уведомление в Telegram.'
                  },
                  {
                    scenario: 'Telegram-бот → сделка',
                    desc: 'Клиент пишет в бот — Claude анализирует сообщение, определяет тип запроса и создаёт сделку или задачу нужному менеджеру.'
                  },
                  {
                    scenario: 'Отчёт → Sheets',
                    desc: 'Ежедневный скрипт выгружает воронку продаж из Bitrix24 в Google Sheets. Руководитель видит актуальные цифры без ручной выгрузки.'
                  }
                ].map(s => (
                  <div
                    key={s.scenario}
                    className='p-4 flex gap-4 items-start'
                    style={{ background: '#f5f5f5' }}
                  >
                    <span
                      className='shrink-0 text-xs px-2 py-1 rounded font-mono font-semibold'
                      style={{
                        background: '#f5f5f5',
                        color: '#111'
                      }}
                    >
                      {s.scenario}
                    </span>
                    <p className='text-sm text-mute leading-relaxed'>
                      {s.desc}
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
                  Нужна интеграция Bitrix24 + Claude под ваш бизнес?
                </p>
                <p className='text-sm text-mute'>
                  Обсудим задачу, выберем способ и запустим пилот за неделю.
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

            {/* Способ 3 — Claude Design */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Способ 3: Claude Design — UI для команды
              </h2>
              <p className='mb-4'>
                Claude Design — продукт Anthropic Labs, запущенный в апреле 2026
                года. Он генерирует полноценные UI-прототипы по текстовому
                описанию: формы, дашборды, карточки сущностей, отчёты.
              </p>
              <p className='mb-6'>
                Применительно к Bitrix24: многие компании хотят кастомный
                интерфейс для своих сотрудников, по сути{' '}
                <Link
                  href={SERVICE_ROUTES.webApp}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  внутреннее веб-приложение
                </Link>{' '}
                — проще стандартного, заточенный под конкретный процесс. Claude
                Design создаёт такой прототип за минуты, экспортирует в код и
                передаёт разработчику, которому остаётся подключить реальный
                API.
              </p>

              <div
                className='p-5'
                style={{
                  background: '#f5f5f5'
                }}
              >
                <p className='text-xs uppercase tracking-widest text-mute mb-3 font-mono'>
                  Что можно сгенерировать
                </p>
                <div className='grid sm:grid-cols-2 gap-3'>
                  {[
                    'Форма быстрого создания лида для колл-центра',
                    'Дашборд воронки продаж с фильтрами по менеджерам',
                    'Карточка клиента с историей сделок и задач',
                    'Отчёт по конверсии этапов для руководителя'
                  ].map(item => (
                    <div
                      key={item}
                      className='flex items-start gap-2 text-sm text-[#333]'
                    >
                      <span className='text-ink mt-0.5 shrink-0'>→</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* С чего начать */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-6'>
                С чего начать: 3 шага
              </h2>
              <div className='space-y-5'>
                {startSteps.map(step => (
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
              Хотите автоматизировать Bitrix24 с Claude?
            </h2>
            <p className='text-mute mb-8 max-w-md mx-auto'>
              Обсудим задачу, выберем подходящий способ и запустим пилот за
              неделю. Работаю по договору.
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
