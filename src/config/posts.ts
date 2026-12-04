import { blogPath } from '@/config/routes'

/**
 * Реестр статей блога — единственный источник списка публикаций.
 *
 * Из него строятся: src/components/Blog.tsx, /blog (индекс) и sitemap.ts.
 * Дата `published` должна совпадать с константой PUBLISHED внутри самой статьи.
 */

export interface BlogPost {
  slug: string
  /** ISO-дата публикации, совпадает с PUBLISHED в файле статьи */
  published: string
  tag: string
  tagColor: string
  tagBg: string
  tagText: string
  title: string
  excerpt: string
}

/** Отсортированы от новых к старым — в этом же порядке выводятся в списках */
const POSTS: BlogPost[] = [
  {
    slug: 'ii-dlya-sozdaniya-sajta-besplatno',
    published: '2026-11-17',
    tag: 'Сайт с ИИ',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title: 'ИИ для создания сайта бесплатно: как сделать сайт с Claude',
    excerpt:
      'Что Claude делает без подписки, сколько стоит Pro, где генерировать картинки и что придётся оплатить и настроить, чтобы сайт приводил клиентов.'
  },
  {
    slug: 'obuchenie-rabote-v-bitrix24-i-amocrm',
    published: '2026-11-16',
    tag: 'Обучение CRM',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title: 'Обучение сотрудников работе в Битрикс24 и amoCRM',
    excerpt:
      'CRM куплена, а менеджеры в ней не работают. Как проходит обучение команды: разбор настройки, программа по ролям, инструкции и проверка через несколько недель.'
  },
  {
    slug: 'trendy-avtomatizacii-biznesa-2026',
    published: '2026-11-10',
    tag: 'Автоматизация',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title: 'Тренды автоматизации бизнеса 2026: что работает, а что пока рано',
    excerpt:
      'Шесть направлений простыми словами: какую задачу решает каждое, кому подходит и что малому бизнесу пока не нужно. С ценами и порядком первых шагов.'
  },
  {
    slug: 'podklyuchenie-domena-i-ssl',
    published: '2026-11-09',
    tag: 'Домены и SSL',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title:
      'Подключение домена и SSL-сертификата: инструкция для владельца сайта',
    excerpt:
      'Что такое домен, DNS и SSL, как подключить их по шагам и что делать, если сайт не открывается или браузер пишет «Не защищено».'
  },
  {
    slug: 'indeksaciya-sajta',
    published: '2026-11-09',
    tag: 'SEO и поиск',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title: 'Индексация сайта: как проверить и ускорить в Яндексе и Google',
    excerpt:
      'Почему страницы не находятся в поиске, как за пять минут узнать причину и что отправить в Вебмастер и Search Console, чтобы поисковик их заметил.'
  },
  {
    slug: 'perenos-sayta-na-vydelennyy-server',
    published: '2026-11-06',
    tag: 'Хостинг и серверы',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title:
      'Как защитить сайт, если хостинг взломают: перенос на выделенный сервер',
    excerpt:
      'Что случилось с хостингами в последние недели, что сделать сегодня и как устроить сайт, чтобы сбой одной компании его не убил.'
  },
  {
    slug: 'vnedrenie-ii-v-biznes',
    published: '2026-10-21',
    tag: 'ИИ в бизнесе',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title: 'Внедрение ИИ в бизнес: пошаговый план, сроки и стоимость',
    excerpt:
      'С чего начать, как встроить ИИ в процессы и отделы, чем ИИ-агент отличается от бота, сколько это стоит под ключ и какие риски учесть.'
  },
  {
    slug: 'opredelenie-konkurentov-sajta',
    published: '2026-10-19',
    tag: 'SEO и конкуренты',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title: 'Определение основных конкурентов сайта и анализ их запросов',
    excerpt:
      'Как найти тех, кто реально забирает ваш поисковый трафик, выгрузить их запросы, сравнить семантику и составить план новых страниц.'
  },
  {
    slug: 'analiz-sajtov-konkurentov',
    published: '2026-07-29',
    tag: 'Анализ конкурентов',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title: 'Анализ сайтов конкурентов: подходы и инструменты',
    excerpt:
      'Как искать конкурентов, какие метрики и технические показатели смотреть, какими сервисами пользоваться и как выделить свой сайт среди конкурентов.'
  },
  {
    slug: 'sozdanie-sajtov-v-moskve',
    published: '2026-07-28',
    tag: 'Разработка сайтов',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title: 'Создание сайтов под ключ: сколько стоит и как заказать сайт',
    excerpt:
      'Из чего складывается цена сайта, сколько занимает разработка по этапам и как выбрать подрядчика, чтобы не переплатить и не переделывать через полгода.'
  },
  {
    slug: 'zachem-biznesu-sajt',
    published: '2026-07-27',
    tag: 'Сайты для бизнеса',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title: 'Зачем бизнесу нужен сайт, если есть соцсети и маркетплейсы',
    excerpt:
      'Честный разбор: экономика лида, SEO как накопительный актив, интеграции с CRM и когда сайт бизнесу правда не нужен.'
  },
  {
    slug: 'chto-takoe-api-sajta',
    published: '2026-07-27',
    tag: 'API и интеграции',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title: 'Что такое API сайта и для чего он нужен',
    excerpt:
      'Как программы общаются между собой, зачем это бизнесу, и какие вебхуки, лимиты и ключи скрываются за словом «интеграция».'
  },
  {
    slug: 'bitrix24-i-claude-avtomatizaciya-crm',
    published: '2026-07-21',
    tag: 'Автоматизация CRM',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title: 'Bitrix24 + Claude: автоматизация CRM без программиста',
    excerpt:
      'Как подключить Claude к Bitrix24 через MCP-сервер, автоматизировать сделки через Claude Code и создавать UI через Claude Design.'
  },
  {
    slug: 'telegram-boty-dlya-biznesa',
    published: '2026-07-07',
    tag: 'Telegram-боты',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title: 'Telegram-бот для бизнеса: продаёт и отвечает 24/7',
    excerpt:
      'Что реально умеет Telegram-бот, какие задачи он закрывает лучше менеджера и когда его внедрение окупается за первый же месяц.'
  },
  {
    slug: 'sozdanie-sajtov-nado-znat',
    published: '2026-06-08',
    tag: 'Разработка',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title: 'Создать сайт сейчас легко. Но это ещё не сайт.',
    excerpt:
      'No-code и ИИ-конструкторы дали всем возможность «сделать сайт». Разбираю, почему большинство таких сайтов не приносят клиентов — и что реально нужно знать.'
  },
  {
    slug: 'avtomatizaciya-biznesa',
    published: '2026-06-08',
    tag: 'Автоматизация',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title:
      'Автоматизация бизнеса: как убрать рутину и сосредоточиться на росте',
    excerpt:
      'Разбираю, что реально можно автоматизировать прямо сейчас — от приёма заявок до аналитики. Инструменты, примеры и пошаговый старт.'
  },
  {
    slug: 'kak-ustanovit-claude-code',
    published: '2026-06-08',
    tag: 'Инструменты',
    tagColor: '#e5e5e5',
    tagBg: '#f5f5f5',
    tagText: '#111',
    title: 'Как установить Claude Code и начать работать: простая инструкция',
    excerpt:
      'Пошаговая инструкция для Mac, Windows и Linux. Простым языком, без технических терминов — от скачивания до первого запроса.'
  }
]

export function getPosts(): BlogPost[] {
  return POSTS
}

export function getPostHref(post: BlogPost): string {
  return blogPath(post.slug)
}

export function formatPostDate(published: string): string {
  return new Date(published).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}
