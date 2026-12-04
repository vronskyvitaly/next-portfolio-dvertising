'use client'

import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import { onConsentChange, readConsent, writeConsent } from '@/lib/legal/consent'
import { LEGAL_ROUTES } from '@/config/routes'

// Баннер рендерится на сервере сразу видимым: если он появляется только после
// гидратации, Lighthouse принимает его текст за LCP и считает его поздним.
// Посетителям с сохранённым выбором баннер прячет инлайн-скрипт в layout
// (атрибут data-consent на <html>) ещё до первой отрисовки, а после гидратации
// клиентский снимок убирает его из DOM.
const subscribe = (onStoreChange: () => void) => onConsentChange(onStoreChange)
const getSnapshot = () => readConsent() === null
const getServerSnapshot = () => true

export function CookieBanner() {
  const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  if (!visible) return null

  return (
    <div
      id='cookie-banner'
      role='dialog'
      aria-modal='false'
      aria-labelledby='cookie-banner-title'
      className='fixed bottom-0 left-0 right-0 z-50 p-4'
    >
      <div
        className='max-w-2xl mx-auto rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4'
        style={{
          background: '#111',
          border: '1px solid rgba(255,255,255,0.15)'
        }}
      >
        <div className='flex-1'>
          <p id='cookie-banner-title' className='text-sm font-semibold text-white mb-1'>
            Мы используем cookie
          </p>
          <p className='text-xs text-[#bdbdbd] leading-relaxed'>
            Технические cookie необходимы для работы сайта. Аналитические устанавливаются только
            с вашего согласия. Подробнее —{' '}
            <Link
              href={LEGAL_ROUTES.cookiePolicy}
              className='text-white underline underline-offset-2 hover:no-underline'
            >
              Политика использования cookie
            </Link>
            .
          </p>
        </div>
        <div className='flex items-center gap-2 shrink-0'>
          <button
            type='button'
            onClick={() => writeConsent('denied')}
            className='px-5 py-2.5 rounded-full text-xs font-medium text-white border border-white/40 hover:border-white transition-colors'
          >
            Отклонить
          </button>
          <button
            type='button'
            onClick={() => writeConsent('granted')}
            className='px-5 py-2.5 rounded-full text-xs font-semibold bg-white text-[#111] hover:bg-[#d9d9d9] transition-colors'
          >
            Принять
          </button>
        </div>
      </div>
    </div>
  )
}
