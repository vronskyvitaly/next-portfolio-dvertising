/**
 * Блок «Коротко» под шапкой статьи: прямой ответ на главный вопрос
 * в 3–4 пунктах. Такие куски поисковики охотнее цитируют в ИИ-ответах,
 * а читатель сразу видит, о чём статья. Под ним — автор и дата обновления.
 */
export default function ArticleSummary({
  points,
  modified
}: {
  points: string[]
  /** Дата обновления в формате YYYY-MM-DD */
  modified: string
}) {
  const modifiedFormatted = new Date(modified).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return (
    <aside aria-label='Коротко' className='mb-14'>
      <div className='border-2 border-ink p-5 sm:p-6'>
        <p className='display text-2xl leading-none! mb-4'>Коротко</p>
        <ul className='space-y-2.5'>
          {points.map(point => (
            <li key={point} className='flex gap-3 text-[#333] leading-relaxed'>
              <span
                aria-hidden='true'
                className='shrink-0 font-semibold text-ink'
              >
                —
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className='mt-3 text-sm text-mute'>
        Виталий Вронский, разработчик · обновлено{' '}
        <time dateTime={modified}>{modifiedFormatted}</time>
      </p>
    </aside>
  )
}
