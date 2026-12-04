import Link from 'next/link'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import JsonLd from '@/components/seo/JsonLd'
import { formatPostDate } from '@/config/posts'
import { ROUTES, blogPath } from '@/config/routes'
import { CRUMBS, jsonLd, posts } from '@/common/data/pages/blog'

export function BlogIndexPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <div className='px-4 sm:px-[3vw] py-12 sm:py-16'>
          <Breadcrumbs items={CRUMBS} />

          <header className='mb-12'>
            <h1 className='display text-[clamp(3.25rem,10vw,10.5rem)] leading-[1.02]! mb-6'>
              Блог
            </h1>
            <p className='text-base sm:text-lg text-mute max-w-2xl leading-relaxed'>
              Пишу о разработке сайтов, автоматизации и интеграциях: цены,
              сроки, технологии и ошибки, которые вижу в реальных проектах.
              Всего {posts.length} материалов.
            </p>
          </header>

          <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-3 gap-y-10 mb-20'>
            {posts.map((post, i) => (
              <Link
                key={post.slug}
                href={blogPath(post.slug)}
                className='group flex flex-col'
              >
                {/* Обложка-плакат: тег статьи крупными буквами */}
                <div
                  className={`@container aspect-16/10 flex items-end overflow-hidden ${
                    i % 2 === 0 ? 'bg-ink text-white' : 'bg-soft text-ink'
                  }`}
                >
                  <span
                    className='display fit-word block p-[6cqi] origin-bottom-left transition-transform duration-700 group-hover:scale-[1.04]'
                    style={
                      { '--l': Math.max(post.tag.length, 6) } as React.CSSProperties
                    }
                  >
                    {post.tag}
                  </span>
                </div>
                <h2 className='mt-3.5 text-[17px] font-medium leading-snug group-hover:underline underline-offset-4'>
                  {post.title}
                </h2>
                <p className='mt-1.5 text-[15px] text-mute leading-relaxed line-clamp-2'>
                  {post.excerpt}
                </p>
                <time dateTime={post.published} className='mt-2 text-sm text-mute'>
                  {formatPostDate(post.published)}
                </time>
              </Link>
            ))}
          </div>

          {/* Переход на коммерческий раздел */}
          <div className='bg-ink text-white p-[clamp(24px,4vw,56px)]'>
            <h2 className='display text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.92]! mb-6'>
              Разработка сайтов
              <br />
              <span className='text-outline [--stroke:#fff]'>под ключ</span>
            </h2>
            <p className='text-base sm:text-lg text-[#bdbdbd] leading-relaxed mb-8 max-w-2xl'>
              Цены, сроки и состав работ по типам сайтов — на отдельной
              странице. Лендинг от 20 000 ₽, корпоративный сайт от 90 000 ₽,
              интернет-магазин от 150 000 ₽.
            </p>
            <Link
              href={ROUTES.services}
              className='inline-flex items-center h-12 px-6 rounded-full bg-white text-ink font-medium transition-colors hover:bg-[#d9d9d9]'
            >
              Смотреть цены и сроки
            </Link>
          </div>
        </div>

      </main>
    </>
  )
}
