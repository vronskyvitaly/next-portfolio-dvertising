/**
 * Аккордеон на нативных <details>/<summary>: содержимое лежит в DOM
 * и индексируется, раскрытие работает без JavaScript.
 * Ответ — строка или несколько абзацев (длинные SEO-разделы страниц услуг).
 */
export type FaqListItem = { q: string; a: string | string[] }

export default function FaqList({ items }: { items: FaqListItem[] }) {
  return (
    <>
      <style>{`
        .faq-light summary { list-style: none; cursor: pointer; -webkit-tap-highlight-color: transparent; }
        .faq-light summary::-webkit-details-marker { display: none; }
        .faq-light .faq-plus { transition: transform .4s cubic-bezier(.2,.8,0,1), background .3s, color .3s; }
        .faq-light[open] .faq-plus { transform: rotate(45deg); background: #111; color: #fff; }
      `}</style>
      <div className='border-t-2 border-ink'>
        {items.map(item => (
          <details key={item.q} className='faq-light group border-b border-line'>
            <summary className='flex items-center justify-between gap-6 py-6'>
              <h3 className='text-lg sm:text-xl font-medium text-ink'>{item.q}</h3>
              <span
                aria-hidden='true'
                className='faq-plus shrink-0 w-11 h-11 rounded-full border-[1.5px] border-ink grid place-items-center text-ink group-hover:bg-soft'
              >
                <svg width='16' height='16' viewBox='0 0 16 16' fill='none'>
                  <path d='M8 2v12M2 8h12' stroke='currentColor' strokeWidth='1.6' />
                </svg>
              </span>
            </summary>
            <div className='pb-6 pr-14 max-w-3xl space-y-4 text-[15px] sm:text-base text-mute leading-relaxed'>
              {(Array.isArray(item.a) ? item.a : [item.a]).map(text => (
                <p key={text.slice(0, 40)}>{text}</p>
              ))}
            </div>
          </details>
        ))}
      </div>
    </>
  )
}
