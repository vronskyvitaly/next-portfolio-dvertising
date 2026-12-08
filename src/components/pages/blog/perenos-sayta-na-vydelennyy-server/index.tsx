import Image from 'next/image'
import ArticleSummary from '@/components/sections/shared/ArticleSummary'
import ArticlePrices from '@/components/sections/shared/ArticlePrices'
import Link from 'next/link'
import type { ReactNode } from 'react'
import BlogBreadcrumbs from '@/components/ui/BlogBreadcrumbs'
import { BLOG_ROUTES, ROUTES } from '@/config/routes'
import {
  PUBLISHED,
  URL_PATH,
  COVER_ALT,
  coverImage,
  MODIFIED
} from './constants'
import {
  jsonLd,
  SRC,
  todaySteps,
  separation,
  benefits,
  notNeeded,
  beforeAfter,
  moveSteps,
  faq,
  summary,
  priceServices,
  articleOffer
} from '@/common/data/pages/blog/perenos-sayta-na-vydelennyy-server'

const linkCls = 'text-ink hover:text-mute underline underline-offset-2'

const tableCard = {
  border: '1px solid #e5e5e5',
  background: '#f5f5f5'
}

const ctaStyle = {
  background: '#111'
}

const calloutStyle = {
  background: '#f5f5f5',
  border: '1px solid #e5e5e5'
}

function Callout({ children }: { children: ReactNode }) {
  return (
    <div className='mt-6 p-5' style={calloutStyle}>
      <p className='text-ink font-medium leading-relaxed'>{children}</p>
    </div>
  )
}

function Src({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target='_blank'
      rel='noopener noreferrer nofollow'
      className={linkCls}
    >
      {children}
    </a>
  )
}

function NumberedList({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <ol className='space-y-4'>
      {items.map((item, i) => (
        <li key={item.title} className='flex gap-4 p-4' style={tableCard}>
          <span
            className='shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold'
            style={{ background: '#f5f5f5', color: '#111' }}
          >
            {i + 1}
          </span>
          <div>
            <p className='font-semibold text-ink mb-1'>{item.title}</p>
            <p className='text-sm text-mute'>{item.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function PerenosSaytaNaVydelennyyServerPage() {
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

          <header className='mb-12'>
            <div className='flex flex-wrap gap-2 mb-6'>
              <span
                className='text-xs px-3 py-1 rounded-full'
                style={{ background: '#f5f5f5', color: '#111' }}
              >
                Хостинг и серверы
              </span>
              <span className='text-xs px-3 py-1 rounded-full border border-line text-mute'>
                {publishedFormatted}
              </span>
              <span className='text-xs px-3 py-1 rounded-full border border-line text-mute'>
                5 мин чтения
              </span>
            </div>

            <h1 className='display text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02]! mb-8'>
              Как защитить сайт, если хостинг взломают:{' '}
              <span className='text-outline'>перенос на выделенный сервер</span>
            </h1>

            <p className='text-lg text-mute leading-relaxed'>
              Что случилось с хостингами в последние недели, что сделать сегодня
              и почему сайту нужна схема, при которой сбой одной компании его не
              убивает.
            </p>
          </header>

          <ArticleSummary points={summary} modified={MODIFIED} />

          <figure
            className='mb-14 overflow-hidden'
            style={{ border: '1px solid #e5e5e5' }}
          >
            <Image
              src={coverImage}
              alt={COVER_ALT}
              placeholder='blur'
              preload
              sizes='(max-width: 768px) 100vw, 720px'
              className='w-full h-auto'
            />
          </figure>

          <article className='space-y-14 text-[#333] leading-relaxed'>
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Что случилось
              </h2>
              <p className='mb-4'>
                В ночь на 2 ноября хостинг Beget подвергся атаке. По заявлению
                компании, данные части клиентов в облачных серверах и хранилищах
                уничтожены, часть резервных копий потеряна, а файловые копии
                сохранились. Попыток скачать или изменить данные клиентов
                компания не нашла (<Src href={SRC.xakep}>Xakep</Src>,{' '}
                <Src href={SRC.kommersant}>Коммерсантъ</Src>,{' '}
                <Src href={SRC.habr2}>Хабр</Src>).
              </p>
              <p className='mb-4'>
                В октябре, по сообщению <Src href={SRC.record}>The Record</Src>,
                через уязвимость у хостинга FirstVDS украли данные клиентов.
              </p>
              <p className='mb-4 text-sm text-mute'>
                Всё по заявлениям компаний, сведения на 6 ноября 2026,
                расследования не завершены.
              </p>
              <Callout>
                Такое может случиться с любым хостингом. Вопрос в том, что вы
                потеряете, если это произойдёт завтра.
              </Callout>
            </section>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Что сделать сегодня
              </h2>
              <NumberedList items={todaySteps} />
              <p className='mt-6'>
                Если к сайту подключены платежи, CRM и рассылки, ключей доступа
                больше, чем кажется. Как они устроены, я объяснял в статье про{' '}
                <Link href={BLOG_ROUTES.chtoTakoeApiSajta} className={linkCls}>
                  API сайта
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Главная ошибка: всё лежит у одной компании
              </h2>
              <p className='mb-4'>
                Обычно сайт, его резервные копии и домен находятся у одного
                хостинга. Если он пострадал, вы теряете всё сразу.
              </p>
              <p className='mb-6'>
                Выделенный сервер у той же компании от этого не спасает, если
                копии лежат там же. По сообщению Хабра, на 4 ноября у Beget была
                запущена лишь часть серверов, которые обслуживает сама компания.
                Спасает разнесение:
              </p>
              <figure
                aria-label='Схема: сайт, резервные копии и домен у разных компаний'
                className='p-5 sm:p-6'
                style={tableCard}
              >
                <div className='grid gap-4 sm:grid-cols-3'>
                  {separation.map(item => (
                    <div
                      key={item.name}
                      className='p-4'
                      style={{
                        border: `1px solid ${item.color}55`,
                        background: `${item.color}12`
                      }}
                    >
                      <p
                        className='font-semibold mb-1'
                        style={{ color: item.color }}
                      >
                        {item.name}
                      </p>
                      <p className='text-xs text-[#333] mb-2'>{item.who}</p>
                      <p className='text-sm text-mute leading-relaxed'>
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </figure>
              <p className='mt-6'>
                Домен связан с сервером через настройку, которую называют DNS.
                Когда она у вас под рукой, сайт можно за минуты направить на
                новое место.
              </p>
            </section>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Что даёт выделенный сервер с Coolify
              </h2>
              <p className='mb-4'>
                Выделенный сервер это целый компьютер в дата-центре, который
                работает только на ваши проекты. На обычном хостинге один сервер
                делят много клиентов.
              </p>
              <p className='mb-4'>
                Coolify это панель, которая сама выкладывает сайт на сервер и
                делает копии по расписанию. Вот что это даёт бизнесу:
              </p>
              <div className='grid gap-4 sm:grid-cols-2'>
                {benefits.map(item => (
                  <div key={item.title} className='p-5' style={tableCard}>
                    <p className='font-semibold text-ink mb-2'>{item.title}</p>
                    <p className='text-sm text-mute leading-relaxed'>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
              <p className='mt-6'>
                Этот сайт я сам держу на своём сервере с Coolify, а выкладка
                идёт автоматически из GitHub.
              </p>
            </section>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Минусы и кому это не нужно
              </h2>
              <p className='mb-4'>
                Выделенный сервер нужно обслуживать: обновлять, следить за
                копиями и доступностью. Для этого нужен человек, сотрудник или
                подрядчик.
              </p>
              <p className='mb-4'>
                В любых программах, включая Coolify, находят ошибки в защите (
                <Src href='https://github.com/coollabsio/coolify/security/advisories'>
                  список на GitHub
                </Src>
                ). Поэтому сервер и панель нужно регулярно обновлять, закрывать
                от посторонних, и кто-то должен за этим следить.
              </p>
              <p className='mb-3'>Кому такая схема не нужна:</p>
              <div className='space-y-3'>
                {notNeeded.map(item => (
                  <div key={item} className='flex items-start gap-3'>
                    <span className='mt-0.5 shrink-0 w-5 h-5 rounded-md border border-r-line flex items-center justify-center text-xs text-red-600'>
                      ×
                    </span>
                    <span className='text-sm text-[#333]'>{item}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Как проходит перенос на выделенный сервер
              </h2>
              <div className='mb-6 overflow-hidden' style={tableCard}>
                <div className='grid grid-cols-2 border-b border-line text-sm font-semibold'>
                  <p className='p-4 text-[#333]'>На обычном хостинге</p>
                  <p className='p-4 text-ink'>На выделенном сервере</p>
                </div>
                {beforeAfter.map(row => (
                  <div
                    key={row.label}
                    className='border-b border-line last:border-0'
                  >
                    <p className='px-4 pt-4 text-xs uppercase tracking-wide text-mute'>
                      {row.label}
                    </p>
                    <div className='grid grid-cols-2 text-sm'>
                      <p className='p-4 text-mute'>{row.before}</p>
                      <p className='p-4 text-ink'>{row.after}</p>
                    </div>
                  </div>
                ))}
              </div>
              <NumberedList items={moveSteps} />
            </section>

            <section>
              <div
                className='flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5'
                style={calloutStyle}
              >
                <div className='flex-1'>
                  <p className='font-semibold text-ink mb-1'>
                    Возьму рутину на себя
                  </p>
                  <p className='text-sm text-mute'>
                    Просто напишите в Telegram.
                  </p>
                </div>
                <a
                  href='https://t.me/vitalyvronsky'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all whitespace-nowrap'
                  style={ctaStyle}
                >
                  Написать в Telegram →
                </a>
              </div>
            </section>

            <ArticlePrices services={priceServices} offer={articleOffer} />

            <section>
              <h2 className='text-2xl font-medium text-ink mb-6'>
                Частые вопросы
              </h2>
              <div className='space-y-4'>
                {faq.map(item => (
                  <div key={item.q} className='p-5' style={tableCard}>
                    <h3 className='font-semibold text-ink mb-2'>{item.q}</h3>
                    <p className='text-sm text-mute leading-relaxed'>
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </article>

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
