import { SITE_URL } from '@/config/contacts'
import { CATALOG_ROW, getService } from '@/config/services'
import type { ServiceFaqItem } from '@/config/services'
import {
  breadcrumbNode,
  faqNode,
  graph,
  organizationNode,
  personNode,
  PERSON_ID
} from '@/lib/schema'
import { BLOG_ROUTES, ROUTES, SERVICE_ROUTES } from '@/config/routes'
import { FULL_URL, TITLE, URL_PATH } from '@/components/pages/ceny/constants'

export const CRUMBS = [
  { name: 'Главная', path: ROUTES.home },
  { name: 'Цены', path: URL_PATH }
]

export interface PriceItem {
  name: string
  /** Что входит и от чего зависит цена */
  note: string
  /** Нижняя граница в рублях */
  priceFrom: number
  /** Цена за месяц или час, а не за проект */
  unit?: 'мес' | 'час'
  duration?: string
  href?: string
}

export interface PriceGroup {
  title: string
  items: PriceItem[]
}

const lending = getService('lending')!
const corporate = getService('korporativnyy-sayt')!
const shop = getService('internet-magazin')!
const webapp = getService('veb-prilozhenie')!

const RUB = new Intl.NumberFormat('ru-RU')

/** «от 20 000 ₽» или «от 10 000 ₽ / мес» */
export function formatPriceItem(item: PriceItem): string {
  return `от ${RUB.format(item.priceFrom)} ₽${item.unit ? ` / ${item.unit}` : ''}`
}

/**
 * Полный прайс: от отдельного макета до сервера и менторства.
 * Цены на сайты берутся из реестра услуг, чтобы не расходиться
 * со страницами /sozdanie-saytov/*.
 */
export const priceGroups: PriceGroup[] = [
  {
    title: 'Макет и сайты',
    items: [
      {
        name: 'Макет сайта через ИИ',
        note: 'Отдельный макет без разработки: собираю его с помощью Claude по вашим пожеланиям. Если потом заказываете разработку у меня, макет входит в неё бесплатно.',
        priceFrom: 5000,
        duration: 'от 2 дней',
        href: BLOG_ROUTES.iiDlyaSozdaniyaSajtaBesplatno
      },
      {
        name: lending.name,
        note: lending.purpose,
        priceFrom: lending.priceFrom,
        duration: lending.duration,
        href: SERVICE_ROUTES.lending
      },
      {
        name: corporate.name,
        note: corporate.purpose,
        priceFrom: corporate.priceFrom,
        duration: corporate.duration,
        href: SERVICE_ROUTES.corporate
      },
      {
        name: webapp.name,
        note: webapp.purpose,
        priceFrom: webapp.priceFrom,
        duration: webapp.duration,
        href: SERVICE_ROUTES.webApp
      },
      {
        name: CATALOG_ROW.name,
        note: CATALOG_ROW.purpose,
        priceFrom: CATALOG_ROW.priceFrom,
        duration: CATALOG_ROW.duration
      },
      {
        name: shop.name,
        note: shop.purpose,
        priceFrom: shop.priceFrom,
        duration: shop.duration,
        href: SERVICE_ROUTES.shop
      },
      {
        name: 'Поддержка сайта после сдачи',
        note: 'Обновления, правки, резервные копии и контроль за работой сайта. Цена зависит от сложности проекта.',
        priceFrom: 2000,
        unit: 'мес'
      }
    ]
  },
  {
    title: 'Мобильные приложения',
    items: [
      {
        name: 'Мобильное приложение',
        note: 'Приложение для iOS и Android с публикацией в App Store и Google Play. Цена и срок зависят от сложности: сколько экранов, нужен ли личный кабинет, оплата, push-уведомления и интеграции с вашими системами.',
        priceFrom: 200000,
        duration: 'от 2 месяцев'
      },
      {
        name: 'Техническая поддержка приложения',
        note: 'Обновления под новые версии iOS и Android, исправление ошибок, мелкие доработки и контроль за работой серверной части.',
        priceFrom: 10000,
        unit: 'мес'
      }
    ]
  },
  {
    title: 'ИИ и автоматизация',
    items: [
      {
        name: 'ИИ-чат на сайте',
        note: 'Виджет на одном сайте отвечает по одному источнику: FAQ, прайс или документ до ~30 страниц. Без интеграций — вопросы, на которые чат не ответил, приходят вам в Telegram.',
        priceFrom: 5000,
        duration: 'от 2 дней'
      },
      {
        name: 'ИИ-ассистент с базой знаний',
        note: 'Отвечает по нескольким источникам: документам, сайту, таблицам. Работает на сайте и в Telegram, собирает заявки и передаёт диалог менеджеру.',
        priceFrom: 40000,
        duration: 'от 1–2 недель',
        href: BLOG_ROUTES.vnedrenieIiVBiznes
      },
      {
        name: 'ИИ-агент с интеграцией в CRM',
        note: 'Сам квалифицирует заявки, заполняет карточки в Битрикс24 или amoCRM и ставит задачи менеджерам.',
        priceFrom: 80000,
        duration: 'от 3–4 недель',
        href: BLOG_ROUTES.bitrix24IClaudeAvtomatizaciyaCrm
      },
      {
        name: 'Telegram-бот',
        note: 'Простой бот для приёма заявок. Бот с ИИ, оплатой и интеграцией с CRM — от 50 000 ₽.',
        priceFrom: 15000,
        href: BLOG_ROUTES.telegramBotyDlyaBiznesa
      },
      {
        name: 'Интеграция CRM',
        note: 'Заявки с сайта и из мессенджеров сразу попадают в Битрикс24 или amoCRM. Своя интеграция со сложной логикой — от 40 000 ₽.',
        priceFrom: 15000,
        href: BLOG_ROUTES.bitrix24IClaudeAvtomatizaciyaCrm
      },
      {
        name: 'Автоматизация бизнеса',
        note: 'Отчёты, документы, уведомления и связки сервисов без ручной работы. Система с ИИ-ассистентом и интеграциями — от 80 000 ₽.',
        priceFrom: 15000,
        href: BLOG_ROUTES.avtomatizaciyaBiznesa
      }
    ]
  },
  {
    title: 'Сервер, обучение и менторство',
    items: [
      {
        name: 'Перенос сайта на свой сервер',
        note: 'Один сайт переезжает на ваш сервер с Coolify: домен, SSL и автоматические копии в другое хранилище. Старый сайт работает до переключения.',
        priceFrom: 2000,
        duration: '1–2 дня',
        href: BLOG_ROUTES.perenosSaytaNaVydelennyyServer
      },
      {
        name: 'Выделенный сервер под несколько проектов',
        note: 'Подбираю мощность и закрываю сервер от посторонних. Несколько сайтов, базы, внутренние сервисы и почта на домене, копии вне сервера и мониторинг доступности. Аренду сервера вы оплачиваете провайдеру напрямую, сервер оформлен на вас.',
        priceFrom: 10000,
        duration: 'от 1 недели',
        href: BLOG_ROUTES.perenosSaytaNaVydelennyyServer
      },
      {
        name: 'Сопровождение сервера',
        note: 'Обновления, проверка резервных копий, контроль доступности и восстановление при сбое.',
        priceFrom: 5000,
        unit: 'мес'
      },
      {
        name: 'Обучение работе в Битрикс24',
        note: 'Обучаю сотрудников работать в CRM на ваших реальных задачах. Цена указана для компании до 20 сотрудников.',
        priceFrom: 40000,
        unit: 'мес',
        href: BLOG_ROUTES.obuchenieRaboteVBitrix24IAmocrm
      },
      {
        name: 'Менторство',
        note: 'Индивидуальные созвоны для разработчиков и предпринимателей: разбор кода и архитектуры, работа с ИИ-инструментами, запуск собственного проекта. Помесячно — 30 000 ₽.',
        priceFrom: 2000,
        unit: 'час'
      }
    ]
  }
]

export const pricingRules = [
  {
    title: 'Цена фиксируется в договоре',
    desc: 'Здесь указаны нижние границы. Точную сумму называю после разбора задачи и записываю в договор до старта.'
  },
  {
    title: 'Оплата по этапам',
    desc: 'Платите частями за сделанное. Если решите остановиться, оплачиваете только готовую часть.'
  },
  {
    title: 'Официально, как самозанятый',
    desc: 'На каждую оплату выдаю чек из «Мой налог». Компании не платят за меня НДФЛ и страховые взносы, НДС в цене нет.'
  },
  {
    title: 'Разбор задачи бесплатно',
    desc: 'Первый созвон 20–30 минут: после него у вас есть понимание объёма, цены и сроков.'
  }
]

export const pricesFaq: ServiceFaqItem[] = [
  {
    q: 'Почему указана цена «от»?',
    a: 'Итог зависит от объёма: числа страниц и экранов, интеграций, оплаты, личного кабинета. Нижняя граница — честная цена самого простого варианта. Точную сумму называю после разбора задачи и фиксирую в договоре.'
  },
  {
    q: 'Входит ли макет в цену разработки?',
    a: 'Да. Если заказываете разработку, макет делаю бесплатно. Отдельно, без разработки, макет через ИИ стоит от 5 000 ₽.'
  },
  {
    q: 'Что входит в техническую поддержку приложения?',
    a: 'Обновления под новые версии iOS и Android, исправление ошибок, мелкие доработки и контроль за работой серверной части. Стоимость — от 10 000 ₽ в месяц, зависит от объёма приложения.'
  },
  {
    q: 'Чем отличаются ИИ-чат, ассистент и агент?',
    a: 'ИИ-чат за 5 000 ₽ отвечает на сайте по одному источнику и не связан с другими системами. Ассистент от 40 000 ₽ работает с несколькими источниками, на сайте и в Telegram, собирает заявки. Агент от 80 000 ₽ встроен в CRM: сам разбирает заявки и ставит задачи менеджерам. Во всех вариантах оплата Claude API идёт отдельно, напрямую с вашего аккаунта Anthropic — помогу его завести.'
  },
  {
    q: 'Сколько стоит менторство?',
    a: '2 000 ₽ за час или 30 000 ₽ в месяц. Помесячный формат выгоднее, если нужны регулярные созвоны и разбор вашего проекта по ходу работы.'
  },
  {
    q: 'Сколько стоит обучение Битрикс24 для большой компании?',
    a: 'Цена от 40 000 ₽ в месяц указана для компании до 20 сотрудников. Для большей команды считаю отдельно — по числу групп и сценариев работы в CRM.'
  }
]

/** Каталог предложений с ценами — коммерческий сигнал для поисковиков */
function offerCatalogNode() {
  return {
    '@type': 'OfferCatalog',
    '@id': `${FULL_URL}#catalog`,
    name: TITLE,
    url: FULL_URL,
    itemListElement: priceGroups.flatMap(group =>
      group.items.map(item => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: item.name,
          description: item.note,
          provider: { '@id': PERSON_ID }
        },
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: item.priceFrom,
          priceCurrency: 'RUB',
          ...(item.unit
            ? { unitText: item.unit === 'мес' ? 'MON' : 'HUR' }
            : {})
        },
        ...(item.href ? { url: `${SITE_URL}${item.href}` } : {})
      }))
    )
  }
}

export const jsonLd = graph(
  personNode(),
  organizationNode(),
  offerCatalogNode(),
  breadcrumbNode(CRUMBS, `${FULL_URL}#breadcrumbs`),
  faqNode(pricesFaq, `${FULL_URL}#faq`)
)
