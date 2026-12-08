import Link from 'next/link'
import TelegramIcon from '@/components/ui/TelegramIcon'
import { contacts } from '@/config/contacts'
import { ROUTES } from '@/config/routes'
import { formatPriceItem, priceGroups } from '@/common/data/pages/ceny'

export interface ArticleOffer {
  title: string
  text: string
}

/**
 * Таблица цен по теме статьи и предложение, ради которого стоит перейти
 * на сайт из ИИ-ответа поиска. Цены берутся из прайса /ceny по названию
 * услуги, поэтому не расходятся с ним.
 */
export default function ArticlePrices({
  services,
  offer
}: {
  /** Названия услуг ровно как в priceGroups на /ceny */
  services: string[]
  offer: ArticleOffer
}) {
  const all = priceGroups.flatMap(group => group.items)
  const rows = services.map(name => {
    const item = all.find(i => i.name === name)
    if (!item) throw new Error(`Услуга «${name}» не найдена в прайсе /ceny`)
    return item
  })

  return (
    <section>
      <h2 className='text-2xl font-medium text-ink mb-4'>Сколько это стоит</h2>
      <div className='overflow-x-auto'>
        <table className='w-full text-sm'>
          <thead>
            <tr className='text-left border-b-2 border-ink'>
              <th className='py-3 pr-4 font-medium'>Услуга</th>
              <th className='py-3 pr-4 font-medium whitespace-nowrap'>Цена</th>
              <th className='hidden sm:table-cell py-3 font-medium whitespace-nowrap'>
                Срок
              </th>
            </tr>
          </thead>
          <tbody className='divide-y divide-line'>
            {rows.map(row => (
              <tr key={row.name}>
                <td className='py-3 pr-4 text-ink align-top'>{row.name}</td>
                <td className='py-3 pr-4 text-ink align-top whitespace-nowrap font-medium'>
                  {formatPriceItem(row)}
                  <span className='sm:hidden block font-normal text-mute'>
                    {row.duration ?? 'по задаче'}
                  </span>
                </td>
                <td className='hidden sm:table-cell py-3 text-mute align-top whitespace-nowrap'>
                  {row.duration ?? 'по задаче'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className='mt-3 text-sm text-mute'>
        Точную цену называю после разбора задачи и фиксирую в договоре.{' '}
        <Link
          href={ROUTES.prices}
          className='text-ink underline underline-offset-2 hover:text-mute'
        >
          Все цены и сроки
        </Link>
      </p>

      <div className='mt-8 bg-ink text-white p-6 sm:p-8'>
        <p className='display text-[1.75rem] leading-none! mb-3'>
          {offer.title}
        </p>
        <p className='text-[15px] text-[#bdbdbd] leading-relaxed mb-6 max-w-xl'>
          {offer.text}
        </p>
        <a
          href={contacts.telegram}
          target='_blank'
          rel='noopener noreferrer'
          className='inline-flex items-center gap-2.5 h-12 px-6 rounded-full bg-white text-ink font-medium whitespace-nowrap transition-colors hover:bg-[#d9d9d9]'
        >
          <TelegramIcon />
          Написать в Telegram
        </a>
      </div>
    </section>
  )
}
