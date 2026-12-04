import { siteConfig } from '@/config/site.config'

export function LegalIndexHeader() {
  return (
    <header className='mb-12'>
      <p className='text-xs uppercase tracking-[0.2em] text-mute mb-3 font-mono'>
        Правовая информация
      </p>
      <h1 className='display text-[clamp(2.75rem,7vw,6rem)] leading-[1.02]! mb-6'>
        Юридические документы
      </h1>
      <p className='text-mute'>
        Документы сайта{' '}
        <a
          href={siteConfig.site.url}
          target='_blank'
          rel='noopener noreferrer'
          className='text-[#333] hover:text-ink transition-colors underline underline-offset-2'
        >
          {siteConfig.site.domain}
        </a>
        , регулирующие обработку персональных данных и условия использования
        сайта.
      </p>
    </header>
  )
}
