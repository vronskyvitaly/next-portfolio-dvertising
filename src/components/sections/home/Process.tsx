import { steps } from '@/common/data/sections/home/process'

export default function Process() {
  return (
    <section id='process' className='px-4 sm:px-[3vw] pt-14 sm:pt-24 text-ink'>
      <div className='flex flex-wrap items-end justify-between gap-x-10 gap-y-3 mb-8 sm:mb-12'>
        <h2 className='display text-[clamp(2.75rem,7vw,6.5rem)]'>Как я работаю</h2>
        <p className='max-w-md text-mute text-base sm:text-lg'>
          Простой процесс без лишней бюрократии
        </p>
      </div>

      <ol className='grid sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10'>
        {steps.map(step => (
          <li key={step.number} className='group border-t-2 border-ink pt-4'>
            <span className='display block text-[clamp(3.5rem,6vw,5.5rem)] text-outline transition-[-webkit-text-fill-color] duration-500 group-hover:[-webkit-text-fill-color:#111]'>
              {step.number}
            </span>
            <h3 className='mt-4 text-lg font-semibold'>{step.title}</h3>
            <p className='mt-2 text-[15px] text-mute leading-relaxed'>
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
