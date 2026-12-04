'use client'

import { useEffect, useRef, useState } from 'react'
import { scatter } from '@/common/data/sections/shared/price-mosaic'

export type MosaicItem = {
  /** Название части работ */
  part: string
  /** Диапазон доли бюджета, например «20–30%» */
  share: string
  /** Середина диапазона в процентах — ею заполняется шкала */
  mid: number
  /** Ширина плитки в сетке из шести колонок */
  span: string
  note: string
}

/**
 * Мозаика структуры цены: плитки складываются в цельный прямоугольник.
 * Пока блок не показался на экране, кусочки разведены в стороны и прозрачны;
 * при попадании в область видимости они по очереди съезжаются на свои места.
 */
export default function PriceMosaic({ items }: { items: MosaicItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [assembled, setAssembled] = useState(false)

  useEffect(() => {
    const node = containerRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setAssembled(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    // overflow-x-clip: пока кусочки разведены, они не должны тянуть
    // горизонтальную прокрутку страницы на узких экранах
    <div
      ref={containerRef}
      className='grid sm:grid-cols-6 gap-2 overflow-x-clip'
    >
      {items.map((item, index) => {
        const piece = scatter[index % scatter.length]
        const delay = index * 120

        return (
          <div
            key={item.part}
            className={`${item.span} transition-all duration-700 ease-out motion-reduce:transition-none`}
            style={{
              transitionDelay: `${delay}ms`,
              opacity: assembled ? 1 : 0,
              transform: assembled
                ? 'none'
                : `translate(${piece.x}px, ${piece.y}px) rotate(${piece.rotate}deg) scale(0.88)`
            }}
          >
            <div className='relative h-full overflow-hidden p-5 sm:p-6 bg-soft transition-colors duration-300 hover:bg-ink hover:text-white group'>

              <div className='relative'>
                <div className='display text-3xl sm:text-4xl mb-2'>
                  {item.share}
                </div>
                <h3 className='text-base font-semibold mb-2'>
                  {item.part}
                </h3>
                <p className='text-sm text-mute group-hover:text-[#bdbdbd] leading-relaxed'>{item.note}</p>

                {/* Шкала доли: заполняется вслед за приземлением плитки */}
                <div className='mt-4 h-1 bg-line group-hover:bg-white/20 overflow-hidden'>
                  <div
                    className='h-full bg-ink group-hover:bg-white transition-[width] duration-1000 ease-out motion-reduce:transition-none'
                    style={{
                      width: assembled ? `${item.mid}%` : '0%',
                      transitionDelay: `${delay + 300}ms`
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
