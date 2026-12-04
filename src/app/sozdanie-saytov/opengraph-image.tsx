import { OG_SIZE, renderOg } from '@/common/helpers/og'
import { formatPrice, getServices } from '@/config/services'

export const alt = 'Создание сайтов под ключ — цены и сроки'
export const size = OG_SIZE
export const contentType = 'image/png'

/** Своя OG-картинка для коммерческого раздела: с ценами прямо на превью */
export default function Image() {
  return renderOg({
    lines: ['Создание сайтов'],
    mutedLines: ['под ключ'],
    facts: getServices()
      .slice(0, 3)
      .map(service => ({
        label: service.name,
        value: formatPrice(service.priceFrom)
      }))
  })
}
