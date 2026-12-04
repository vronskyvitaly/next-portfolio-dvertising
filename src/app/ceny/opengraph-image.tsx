import { OG_SIZE, renderOg } from '@/common/helpers/og'

export const alt = 'Цены на разработку сайтов и приложений'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return renderOg({
    lines: ['Цены'],
    mutedLines: ['и сроки'],
    facts: [
      { label: 'Макет через ИИ', value: 'от 5 000 ₽' },
      { label: 'Лендинг', value: 'от 20 000 ₽' },
      { label: 'Приложение', value: 'от 200 000 ₽' }
    ]
  })
}
