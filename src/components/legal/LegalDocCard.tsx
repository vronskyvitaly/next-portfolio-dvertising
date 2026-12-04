import Link from 'next/link'
import type { DocumentRevision } from '@/lib/legal/types'
import type { LegalDocument } from '@/lib/legal/registry'
import { formatRussianDate } from '@/lib/legal/format'
import { legalPath } from '@/config/routes'

export function LegalDocCard({
  doc,
  revision
}: {
  doc: LegalDocument
  revision?: DocumentRevision
}) {
  return (
    <li>
      <Link
        href={legalPath(doc.slug)}
        className='group flex flex-row items-center gap-3 p-5 transition-all hover:border-ink hover:bg-soft'
        style={{ background: '#f5f5f5' }}
      >
        <div className='flex-1 min-w-0'>
          <div className='flex flex-wrap items-start gap-2 mb-1'>
            <h2 className='text-sm font-semibold text-ink group-hover:text-mute transition-colors leading-snug'>
              {doc.title}
            </h2>
            <span
              className='shrink-0 text-xs px-2 py-0.5 rounded-full'
              style={{
                background: '#f5f5f5',
                color: '#111'
              }}
            >
              {doc.basis}
            </span>
          </div>
          <p className='text-xs text-mute leading-relaxed'>{doc.description}</p>
          {revision && (
            <p className='text-xs text-mute mt-2'>
              Редакция {revision.version} от{' '}
              <time dateTime={revision.effectiveDate}>
                {formatRussianDate(revision.effectiveDate)}
              </time>
            </p>
          )}
        </div>
        <svg
          width='16'
          height='16'
          viewBox='0 0 16 16'
          fill='none'
          className='shrink-0 text-mute group-hover:text-mute transition-colors'
        >
          <path
            d='M6 4l4 4-4 4'
            stroke='currentColor'
            strokeWidth='1.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
      </Link>
    </li>
  )
}
