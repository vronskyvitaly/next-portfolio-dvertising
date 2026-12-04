import Link from 'next/link'
import { formatPostDate, getPosts } from '@/config/posts'
import { ROUTES, blogPath } from '@/config/routes'
import { HOME_POSTS_LIMIT } from '@/common/data/sections/home/blog'

export default function Blog() {
  const posts = getPosts().slice(0, HOME_POSTS_LIMIT)

  return (
    <section id='blog' className='px-4 sm:px-[3vw] pt-14 sm:pt-24 text-ink'>
      <div className='flex items-end justify-between gap-4 mb-5'>
        <h2 className='text-2xl font-medium'>Из блога</h2>
        <Link
          href={ROUTES.blog}
          className='inline-flex items-center h-12 px-5 rounded-full border-[1.5px] border-ink text-sm font-medium whitespace-nowrap transition-colors hover:bg-ink hover:text-white'
        >
          Все статьи
        </Link>
      </div>

      <div className='grid sm:grid-cols-3 gap-3 gap-y-8'>
        {posts.map((post, i) => (
          <Link key={post.slug} href={blogPath(post.slug)} className='group flex flex-col'>
            {/* Обложка-плакат: тег статьи крупными буквами */}
            <div
              className={`@container aspect-16/10 flex items-end overflow-hidden ${
                i % 2 === 0 ? 'bg-ink text-white' : 'bg-soft text-ink'
              }`}
            >
              <span
                className='display fit-word block p-[6cqi] origin-bottom-left transition-transform duration-700 group-hover:scale-[1.04]'
                style={{ '--l': Math.max(post.tag.length, 6) } as React.CSSProperties}
              >
                {post.tag}
              </span>
            </div>
            <h3 className='mt-3.5 text-[17px] font-medium leading-snug group-hover:underline underline-offset-4'>
              {post.title}
            </h3>
            <p className='mt-1.5 text-[15px] text-mute leading-relaxed line-clamp-2'>
              {post.excerpt}
            </p>
            <time dateTime={post.published} className='mt-2 text-sm text-mute'>
              {formatPostDate(post.published)}
            </time>
          </Link>
        ))}
      </div>
    </section>
  )
}
