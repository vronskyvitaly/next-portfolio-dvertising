import { BLOG_ROUTES, ROUTES, SERVICE_ROUTES } from '@/config/routes'

export interface HomeService {
  /** Короткое слово для карточки-плаката, до 8 букв */
  word: string
  /** Полное название услуги под карточкой */
  title: string
  description: string
  /** Страница услуги или статья; без ссылки карточка ведёт к контактам */
  href?: string
}

/** Все направления: карточки в «Услугах» и бегущая строка на первом экране */
export const services: HomeService[] = [
  {
    word: 'Сайты',
    title: 'Создание сайтов',
    description: 'Лендинги и корпоративные сайты, которые приводят заявки',
    href: ROUTES.services
  },
  {
    word: 'Магазины',
    title: 'Интернет-магазины',
    description: 'Каталог, корзина, онлайн-оплата и доставка',
    href: SERVICE_ROUTES.shop
  },
  {
    word: 'Веб',
    title: 'Веб-приложения',
    description: 'Личные кабинеты, сервисы и внутренние системы',
    href: SERVICE_ROUTES.webApp
  },
  {
    word: 'Mobile',
    title: 'Мобильные приложения',
    description: 'Приложения для iOS и Android'
  },
  {
    word: 'Боты',
    title: 'Telegram-боты',
    description: 'Запись, заказы и ответы клиентам без менеджера',
    href: BLOG_ROUTES.telegramBotyDlyaBiznesa
  },
  {
    word: 'AI',
    title: 'AI-ассистенты',
    description: 'Нейросеть отвечает по вашим документам и базе знаний',
    href: BLOG_ROUTES.vnedrenieIiVBiznes
  },
  {
    word: 'CRM',
    title: 'Интеграция CRM',
    description: 'Битрикс24 и amoCRM: заявки с сайта сразу попадают в работу',
    href: BLOG_ROUTES.bitrix24IClaudeAvtomatizaciyaCrm
  },
  {
    word: 'Обучение',
    title: 'Обучение Битрикс24 и amoCRM',
    description: 'Учу сотрудников работать в CRM',
    href: BLOG_ROUTES.obuchenieRaboteVBitrix24IAmocrm
  },
  {
    word: 'Авто',
    title: 'Автоматизация бизнеса',
    description: 'Документы, отчёты, уведомления и интеграции без ручной рутины',
    href: BLOG_ROUTES.avtomatizaciyaBiznesa
  }
]
