'use client'

import { useRef } from 'react'

/**
 * Горизонтальная полка карточек: свайп, стрелки и клавиши ← →.
 * Карточки передаются детьми и рендерятся на сервере.
 */
export default function Shelf({
  title,
  action,
  children
}: {
  title: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)

  const move = (dir: number) => {
    const el = ref.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  const arrow = (dir: number) => (
    <button
      type='button'
      onClick={() => move(dir)}
      aria-label={dir < 0 ? 'Назад' : 'Вперёд'}
      className='w-12 h-12 rounded-full bg-soft grid place-items-center transition-colors hover:bg-[#d9d9d9] focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-2'
    >
      <svg width='18' height='18' viewBox='0 0 18 18' fill='none' aria-hidden='true'>
        <path
          d={dir < 0 ? 'M11 3 5 9l6 6' : 'm7 3 6 6-6 6'}
          stroke='currentColor'
          strokeWidth='1.8'
        />
      </svg>
    </button>
  )

  return (
    <>
      <div className='flex items-end justify-between gap-4 mb-5'>
        <h2 className='text-2xl font-medium'>{title}</h2>
        <div className='flex items-center gap-2.5'>
          {action}
          <div className='hidden sm:flex gap-2.5'>
            {arrow(-1)}
            {arrow(1)}
          </div>
        </div>
      </div>
      <div
        ref={ref}
        tabIndex={0}
        role='region'
        aria-label={title}
        onKeyDown={e => {
          if (e.key === 'ArrowRight') {
            e.preventDefault()
            move(1)
          }
          if (e.key === 'ArrowLeft') {
            e.preventDefault()
            move(-1)
          }
        }}
        className='shelf flex gap-3 overflow-x-auto snap-x snap-mandatory focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-4'
      >
        {children}
      </div>
    </>
  )
}
