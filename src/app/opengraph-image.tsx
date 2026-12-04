import { OG_SIZE, renderOg } from '@/common/helpers/og'

export const alt = 'Виталий Вронский — разработка сайтов и приложений под ключ'
export const size = OG_SIZE
export const contentType = 'image/png'

/** OG-картинка по умолчанию: наследуется всеми маршрутами без своей */
export default function Image() {
  return renderOg({
    lines: ['Разработка сайтов', 'и приложений'],
    mutedLines: ['под ключ'],
    titleSize: 90,
    facts: [
      { label: 'опыта', value: '5+ лет' },
      { label: 'проектов', value: '30+' },
      { label: 'официально', value: 'Договор' },
      { label: 'консультация', value: 'Бесплатно' }
    ]
  })
}
