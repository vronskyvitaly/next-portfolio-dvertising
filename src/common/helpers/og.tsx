import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

/**
 * Общий макет OG-картинок (превью ссылки в Telegram, соцсетях, мессенджерах)
 * в чёрно-белом стиле сайта: заголовок Oswald капсом, последние строки серым
 * (контур как на сайте Satori не рисует: text-stroke не поддерживается).
 * Satori поддерживает только flexbox — grid не использовать; у каждого
 * блока с несколькими детьми должен быть display: flex.
 */

export const OG_SIZE = { width: 1200, height: 630 }

export interface OgFact {
  label: string
  value: string
}

interface OgOptions {
  /** Строки заголовка белым */
  lines: string[]
  /** Строки заголовка серым — вместо контура на сайте */
  mutedLines: string[]
  /** Плашки с цифрами внизу; без них — строка note */
  facts?: OgFact[]
  note?: string
  /** Размер заголовка подбирается под длину строк */
  titleSize?: number
}

export async function renderOg({
  lines,
  mutedLines,
  facts,
  note,
  titleSize = 120
}: OgOptions) {
  const oswald = await readFile(
    join(process.cwd(), 'assets/fonts/Oswald-Bold.ttf')
  )

  const display = {
    fontFamily: 'Oswald',
    fontWeight: 700,
    textTransform: 'uppercase' as const,
    lineHeight: 1.14
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#111111',
          color: '#ffffff',
          padding: '64px 72px'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 24,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#9a9a9a'
          }}
        >
          <span>Виталий Вронский</span>
          <span>vitalyvronsky.ru</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {lines.map(line => (
            <div key={line} style={{ ...display, fontSize: titleSize }}>
              {line}
            </div>
          ))}
          {mutedLines.map(line => (
            <div
              key={line}
              style={{ ...display, fontSize: titleSize, color: '#5c5c5c' }}
            >
              {line}
            </div>
          ))}
        </div>

        {facts ? (
          <div style={{ display: 'flex', gap: 16 }}>
            {facts.map(fact => (
              <div
                key={fact.label}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  borderTop: '3px solid #ffffff',
                  paddingTop: 14
                }}
              >
                <span style={{ fontSize: 22, color: '#9a9a9a' }}>
                  {fact.label}
                </span>
                <span style={{ ...display, fontSize: 44, marginTop: 6 }}>
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              borderTop: '3px solid #ffffff',
              paddingTop: 18,
              fontSize: 28,
              color: '#bdbdbd'
            }}
          >
            {note}
          </div>
        )}
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [{ name: 'Oswald', data: oswald, style: 'normal', weight: 700 }]
    }
  )
}
