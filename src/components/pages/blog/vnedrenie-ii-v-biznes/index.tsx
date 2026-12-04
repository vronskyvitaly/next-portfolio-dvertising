import Image from 'next/image'
import Link from 'next/link'
import BlogBreadcrumbs from '@/components/ui/BlogBreadcrumbs'
import { BLOG_ROUTES, ROUTES } from '@/config/routes'
import { PUBLISHED, URL_PATH, COVER_ALT, coverImage } from './constants'
import {
  jsonLd,
  reasons,
  stages,
  departments,
  chatbotVsAgent,
  agentSteps,
  costRows,
  costFactors,
  risks,
  metrics,
  selectionRules,
  mistakes,
  startChecklist,
  competitors,
  faq
} from '@/common/data/pages/blog/vnedrenie-ii-v-biznes'

const tableCard = {
  border: '1px solid #e5e5e5',
  background: '#f5f5f5'
}

const ctaStyle = {
  background: '#111'
}

export function VnedrenieIiVBiznesPage() {
  const publishedFormatted = new Date(PUBLISHED).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <div className='max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16'>
          <BlogBreadcrumbs path={URL_PATH} />

          <header className='mb-12'>
            <div className='flex flex-wrap gap-2 mb-6'>
              <span
                className='text-xs px-3 py-1 rounded-full'
                style={{ background: '#f5f5f5', color: '#111' }}
              >
                ИИ в бизнесе
              </span>
              <span className='text-xs px-3 py-1 rounded-full border border-line text-mute'>
                {publishedFormatted}
              </span>
              <span className='text-xs px-3 py-1 rounded-full border border-line text-mute'>
                16 мин чтения
              </span>
            </div>

            <h1 className='display text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02]! mb-8'>
              Внедрение ИИ в бизнес:{' '}
              <span className='text-outline'>
                пошаговый план, сроки и стоимость
              </span>
            </h1>

            <p className='text-lg text-mute leading-relaxed'>
              Внедрение ИИ в бизнес начинается не с выбора нейросети, а с выбора
              задачи, которую она должна решить. Разбираю, как встроить ИИ в
              бизнес-процессы, какие сценарии работают по отделам, чем ИИ-агент
              отличается от чат-бота, сколько это стоит под ключ и где компании
              теряют деньги.
            </p>
          </header>

          <figure
            className='mb-14 overflow-hidden'
            style={{ border: '1px solid #e5e5e5' }}
          >
            <Image
              src={coverImage}
              alt={COVER_ALT}
              placeholder='blur'
              preload
              sizes='(max-width: 768px) 100vw, 720px'
              className='w-full h-auto'
            />
          </figure>

          <article className='space-y-14 text-[#333] leading-relaxed'>
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Почему большинство внедрений ИИ заканчиваются ничем
              </h2>
              <p className='mb-4'>
                Типичная история: руководитель прочитал про ИИ, купил доступ к
                нескольким сервисам и поручил команде «использовать». Через
                месяц выясняется, что выручка не изменилась, а сотрудники либо
                забыли про инструмент, либо тайно гоняют через него личные
                задачи.
              </p>
              <p className='mb-6'>
                Проблема почти всегда не в технологии. Вот что я вижу в
                клиентских проектах чаще всего:
              </p>
              <div className='space-y-4'>
                {reasons.map(item => (
                  <div
                    key={item.title}
                    className='p-5'
                    style={{ background: '#f5f5f5' }}
                  >
                    <p className='font-semibold text-ink mb-2'>{item.title}</p>
                    <p className='text-sm text-mute leading-relaxed'>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
              <div
                className='mt-6 p-5'
                style={{
                  background: '#f5f5f5'
                }}
              >
                <p className='text-ink font-medium leading-relaxed'>
                  Рабочая формула: один процесс, один измеримый результат, один
                  ответственный. Всё остальное приходит после первого успешного
                  пилота.
                </p>
              </div>
            </section>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Что такое внедрение ИИ в бизнес-процессы
              </h2>
              <p className='mb-4'>
                Внедрение ИИ в бизнес-процессы - это встраивание языковых
                моделей и других алгоритмов в конкретные рабочие операции:
                обработку заявки, ответ клиенту, проверку документа, подготовку
                отчёта. Результатом становится не «у нас есть нейросеть», а
                «заявка обрабатывается за три минуты вместо часа».
              </p>
              <p className='mb-4'>
                Важно различать три уровня, потому что цена и сроки у них
                отличаются в разы:
              </p>
              <ul className='list-disc pl-6 space-y-2 mb-4'>
                <li>
                  <span className='text-ink'>Личное использование:</span>{' '}
                  сотрудники сами пользуются чат-ассистентами для текстов и
                  анализа. Дёшево, но эффект не системный.
                </li>
                <li>
                  <span className='text-ink'>Встроенный сценарий:</span> ИИ
                  работает внутри процесса, подключён к CRM, почте или
                  мессенджеру и выполняет заданную операцию.
                </li>
                <li>
                  <span className='text-ink'>ИИ-агент:</span> система сама
                  выбирает шаги и инструменты для достижения цели, под контролем
                  правил и человека.
                </li>
              </ul>
              <p>
                Эта статья в основном про второй и третий уровни. Базу про
                автоматизацию без ИИ - когда достаточно обычных интеграций - я
                разбирал в материале{' '}
                <Link
                  href={BLOG_ROUTES.avtomatizaciyaBiznesa}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  «Автоматизация бизнеса»
                </Link>
                . Иногда процесс решается без нейросети вообще, и это нормальный
                результат аудита.
              </p>
            </section>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                С чего начать внедрение ИИ в бизнес: 6 этапов
              </h2>
              <p className='mb-6'>
                Сроки ниже - ориентиры для малого и среднего бизнеса. Они
                сдвигаются в зависимости от состояния данных и числа
                согласований на вашей стороне.
              </p>
              <ol className='relative space-y-4'>
                {stages.map((item, i) => (
                  <li
                    key={item.title}
                    className='flex gap-4 p-4'
                    style={tableCard}
                  >
                    <span
                      className='shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold'
                      style={{
                        background: '#f5f5f5',
                        color: '#111'
                      }}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <div className='flex flex-wrap items-center gap-2 mb-1'>
                        <p className='font-semibold text-ink'>{item.title}</p>
                        <span className='text-xs px-2 py-0.5 rounded-full border border-line text-mute'>
                          {item.time}
                        </span>
                      </div>
                      <p className='text-sm text-mute'>{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className='mt-6'>
                Сложность в том, что этапы 3 и 4 нельзя полностью формализовать.
                Именно на них выясняется, что данные лежат в трёх системах, у
                менеджеров свои неписаные правила, а «типовой вопрос клиента»
                встречается в десяти формулировках. Здесь и нужен опыт.
              </p>
            </section>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Сценарии по отделам: куда ИИ приносит пользу
              </h2>
              <p className='mb-6'>
                Ниже - сценарии, которые встречаются в проектах чаще всего.
                Начинать стоит с отдела, где больше повторяющейся работы и проще
                измерить результат.
              </p>
              <div className='space-y-4'>
                {departments.map(dep => (
                  <div
                    key={dep.name}
                    className='p-5'
                    style={{
                      border: `1px solid ${dep.color}33`,
                      background: `${dep.color}0d`
                    }}
                  >
                    <p
                      className='font-semibold mb-3'
                      style={{ color: dep.color }}
                    >
                      {dep.name}
                    </p>
                    <ul className='space-y-2'>
                      {dep.items.map(text => (
                        <li
                          key={text}
                          className='flex gap-2 text-sm text-[#333]'
                        >
                          <span style={{ color: dep.color }}>•</span>
                          <span>{text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className='mt-6'>
                Для продаж и поддержки самый частый вариант - связка с CRM. Как
                это выглядит на практике, я показывал в статье про{' '}
                <Link
                  href={BLOG_ROUTES.bitrix24IClaudeAvtomatizaciyaCrm}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  автоматизацию Битрикс24 с помощью Claude
                </Link>
                , а клиентский канал в мессенджере разбирает материал про{' '}
                <Link
                  href={BLOG_ROUTES.telegramBotyDlyaBiznesa}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  Telegram-ботов для бизнеса
                </Link>
                .
              </p>
            </section>

            <div
              className='flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5'
              style={{
                background: '#f5f5f5'
              }}
            >
              <div className='flex-1'>
                <p className='font-semibold text-ink mb-1'>
                  Не уверены, с какого процесса начать?
                </p>
                <p className='text-sm text-mute'>
                  Опишите, чем заняты ваши сотрудники в течение недели. Я
                  подскажу, где ИИ даст эффект, а где хватит обычной
                  автоматизации. Первый разбор бесплатный.
                </p>
              </div>
              <a
                href='https://t.me/vitalyvronsky'
                target='_blank'
                rel='noopener noreferrer'
                className='shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all whitespace-nowrap'
                style={ctaStyle}
              >
                Написать →
              </a>
            </div>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Внедрение ИИ-агентов в бизнес: чем это отличается от чат-бота
              </h2>
              <p className='mb-4'>
                Внедрение ИИ-агентов в бизнес-процессы - самая быстрорастущая
                часть рынка, и самая рискованная. Обычный бот только отвечает.
                Агент действует: создаёт сделку, проверяет остатки, назначает
                встречу. Поэтому ошибка агента стоит дороже ошибки бота.
              </p>
              <div className='overflow-x-auto mb-8'>
                <table className='w-full text-sm'>
                  <thead>
                    <tr
                      className='text-left'
                      style={{
                        borderBottom: '1px solid #e5e5e5'
                      }}
                    >
                      <th className='py-3 pr-4 text-mute font-medium'>
                        Параметр
                      </th>
                      <th className='py-3 pr-4 text-mute font-medium'>
                        Чат-бот
                      </th>
                      <th className='py-3 text-mute font-medium'>ИИ-агент</th>
                    </tr>
                  </thead>
                  <tbody className='divide-y divide-line'>
                    {chatbotVsAgent.map(row => (
                      <tr key={row.row}>
                        <td className='py-3 pr-4 text-ink align-top'>
                          {row.row}
                        </td>
                        <td className='py-3 pr-4 text-mute align-top'>
                          {row.bot}
                        </td>
                        <td className='py-3 text-ink align-top'>{row.agent}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className='text-xl font-semibold text-ink mb-3'>
                Из чего состоит рабочий агент
              </h3>
              <div className='grid gap-4 sm:grid-cols-2'>
                {agentSteps.map(item => (
                  <div key={item.title} className='p-5' style={tableCard}>
                    <p className='font-semibold text-ink mb-2'>{item.title}</p>
                    <p className='text-sm text-mute leading-relaxed'>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
              <p className='mt-6'>
                Для подключения к вашим системам агенту нужен программный
                интерфейс. Если вы не уверены, что это такое и есть ли он у
                вашей CRM, прочитайте{' '}
                <Link
                  href={BLOG_ROUTES.chtoTakoeApiSajta}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  разбор про API сайта
                </Link>
                : вебхуки, лимиты и ключи доступа определяют, насколько надёжным
                получится решение.
              </p>
            </section>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Внедрение ИИ в бизнес под ключ: сроки и стоимость
              </h2>
              <p className='mb-4'>
                Вопрос «сколько стоит» самый частый и самый неудобный: честный
                ответ «зависит». Чтобы дать вам ориентир, ниже вилки, которые я
                использую при первичной оценке. Это не публичный прайс и не
                статистика рынка, а диапазоны для планирования бюджета.
              </p>
              <div className='overflow-x-auto'>
                <table className='w-full text-sm'>
                  <thead>
                    <tr
                      className='text-left'
                      style={{
                        borderBottom: '1px solid #e5e5e5'
                      }}
                    >
                      <th className='py-3 pr-4 text-mute font-medium'>
                        Тип решения
                      </th>
                      <th className='py-3 pr-4 text-mute font-medium'>
                        Пример
                      </th>
                      <th className='py-3 pr-4 text-mute font-medium whitespace-nowrap'>
                        Срок
                      </th>
                      <th className='py-3 text-mute font-medium whitespace-nowrap'>
                        Вилка
                      </th>
                    </tr>
                  </thead>
                  <tbody className='divide-y divide-line'>
                    {costRows.map(row => (
                      <tr key={row.type}>
                        <td className='py-3 pr-4 text-ink align-top'>
                          {row.type}
                        </td>
                        <td className='py-3 pr-4 text-mute align-top'>
                          {row.example}
                        </td>
                        <td className='py-3 pr-4 text-[#333] align-top whitespace-nowrap'>
                          {row.time}
                        </td>
                        <td className='py-3 text-ink align-top whitespace-nowrap'>
                          {row.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className='mt-4 text-sm text-mute'>
                К разовой стоимости добавляется ежемесячный расход: оплата
                моделей по объёму запросов, хостинг и сопровождение. Нижние
                границы по всем услугам — на странице{' '}
                <Link
                  href={ROUTES.prices}
                  className='underline underline-offset-2 hover:text-ink'
                >
                  цен
                </Link>
                .
              </p>

              <h3 className='text-xl font-semibold text-ink mt-10 mb-3'>
                От чего зависит цена
              </h3>
              <div className='space-y-3'>
                {costFactors.map(item => (
                  <div key={item} className='flex items-start gap-3'>
                    <span className='mt-1 shrink-0 w-5 h-5 rounded-md border border-line flex items-center justify-center text-xs text-ink'>
                      ✓
                    </span>
                    <span className='text-sm text-[#333]'>{item}</span>
                  </div>
                ))}
              </div>
              <p className='mt-6'>
                Если нужна оценка именно вашего проекта, быстрее всего заполнить{' '}
                <Link
                  href={ROUTES.brief}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  бриф
                </Link>
                : по нему я называю диапазон и срок до начала работ.
              </p>
            </section>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Риски: данные, 152-ФЗ и галлюцинации
              </h2>
              <p className='mb-6'>
                Здесь большинство материалов в выдаче ограничиваются фразой
                «учитывайте риски». Я предлагаю конкретнее:
              </p>
              <div className='space-y-4'>
                {risks.map(item => (
                  <div
                    key={item.title}
                    className='p-5'
                    style={{ background: '#f5f5f5' }}
                  >
                    <p className='font-semibold text-ink mb-2'>{item.title}</p>
                    <p className='text-sm text-mute leading-relaxed'>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
              <div
                className='mt-6 p-5'
                style={{
                  background: '#f5f5f5'
                }}
              >
                <p className='text-ink font-medium leading-relaxed'>
                  Практическое правило: чем дороже последствия ошибки, тем ближе
                  к шагу должен стоять человек. Черновик письма можно отправлять
                  автоматически, а возврат денег и договор лучше подтверждать
                  вручную.
                </p>
              </div>
            </section>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Как считать окупаемость внедрения ИИ
              </h2>
              <p className='mb-6'>
                Выберите две-три метрики до старта и не меняйте их по ходу
                проекта. Из этого списка обычно хватает трёх:
              </p>
              <div className='grid gap-4 sm:grid-cols-2'>
                {metrics.map(item => (
                  <div key={item.title} className='p-5' style={tableCard}>
                    <p className='font-semibold text-ink mb-2'>{item.title}</p>
                    <p className='text-sm text-mute leading-relaxed'>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
              <h3 className='text-xl font-semibold text-ink mt-10 mb-3'>
                Условный пример расчёта
              </h3>
              <p className='mb-4'>
                Цифры выдуманные, они нужны только чтобы показать логику.
                Допустим, три менеджера тратят по 6 часов в неделю на ввод
                данных заявок в CRM. Это 18 часов в неделю, около 72 часов в
                месяц. Если час стоит 500 рублей, это 36 тысяч рублей в месяц.
                Решение, которое забирает 80% этой работы, экономит около 29
                тысяч в месяц. Минус 5 тысяч на модели и сопровождение даёт 24
                тысячи чистой экономии.
              </p>
              <p>
                При разработке за 200 тысяч срок возврата - около восьми
                месяцев. Это только прямая экономия: скорость ответа и меньшее
                число потерянных заявок в расчёт не вошли, а они нередко дают
                больше. Если пример кажется вам слабым, то именно такие расчёты
                и отсеивают плохие идеи до разработки.
              </p>
            </section>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Как выбрать компанию или специалиста по внедрению ИИ
              </h2>
              <p className='mb-6'>
                Рынок компаний по внедрению ИИ в бизнес пока сырой: рядом
                работают крупные интеграторы, студии, фрилансеры и вчерашние
                «продавцы курсов». Вот на что я бы смотрел на месте заказчика:
              </p>
              <div className='space-y-3'>
                {selectionRules.map((item, i) => (
                  <div
                    key={item.title}
                    className='flex gap-4 p-4'
                    style={tableCard}
                  >
                    <span
                      className='shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold'
                      style={{
                        background: '#f5f5f5',
                        color: '#111'
                      }}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <p className='font-semibold text-ink mb-0.5'>
                        {item.title}
                      </p>
                      <p className='text-sm text-mute'>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className='mt-6'>
                Что до обучения: короткий курс для команды полезен, чтобы
                сотрудники понимали ограничения моделей. Но курс сам по себе
                ничего не внедряет, поэтому эффективнее учить людей прямо на
                задачах пилота.
              </p>
            </section>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Ошибки, которые стоят денег
              </h2>
              <div className='space-y-3'>
                {mistakes.map(item => (
                  <div key={item} className='flex items-start gap-3'>
                    <span className='mt-0.5 shrink-0 w-5 h-5 rounded-md border border-r-line flex items-center justify-center text-xs text-red-600'>
                      ×
                    </span>
                    <span className='text-sm text-[#333]'>{item}</span>
                  </div>
                ))}
              </div>
            </section>

            <div
              className='flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5'
              style={{
                background: '#f5f5f5'
              }}
            >
              <div className='flex-1'>
                <p className='font-semibold text-ink mb-1'>
                  Нужна оценка вашего проекта?
                </p>
                <p className='text-sm text-mute'>
                  Беру ограниченное число проектов в месяц, чтобы вести каждый
                  без спешки. Опишите процесс в брифе, и я верну вилку цены и
                  срок пилота.
                </p>
              </div>
              <Link
                href={ROUTES.brief}
                className='shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all whitespace-nowrap'
                style={ctaStyle}
              >
                Заполнить бриф →
              </Link>
            </div>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Чек-лист перед стартом
              </h2>
              <div className='space-y-3'>
                {startChecklist.map(item => (
                  <div key={item} className='flex items-start gap-3'>
                    <span className='mt-1 shrink-0 w-5 h-5 rounded-md border border-line flex items-center justify-center text-xs text-ink'>
                      ✓
                    </span>
                    <span className='text-sm text-[#333]'>{item}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Чем эта статья отличается от остальных в выдаче
              </h2>
              <p className='mb-6'>
                Перед написанием я посмотрел, что отвечают на запрос «внедрение
                ИИ в бизнес» популярные материалы, и сознательно закрыл их
                пробелы:
              </p>
              <div className='space-y-4'>
                {competitors.map(item => (
                  <div key={item.name} className='p-5' style={tableCard}>
                    <p className='font-semibold text-ink mb-2'>{item.name}</p>
                    <p className='text-sm text-mute leading-relaxed'>
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
              <p className='mt-6'>
                Отсюда в этой статье сценарии по отделам, отдельный разбор
                агентов, вилки цен с оговорками и конкретный раздел про 152-ФЗ.
                Цифры без источников я не использую: там, где нужен пример, он
                помечен как условный.
              </p>
            </section>

            <section>
              <h2 className='text-2xl font-medium text-ink mb-6'>
                Частые вопросы о внедрении ИИ в бизнес
              </h2>
              <div className='space-y-4'>
                {faq.map(item => (
                  <div key={item.q} className='p-5' style={tableCard}>
                    <h3 className='font-semibold text-ink mb-2'>{item.q}</h3>
                    <p className='text-sm text-mute leading-relaxed'>
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </article>

          <div className='mt-14 p-6' style={tableCard}>
            <h2 className='text-xl font-bold text-ink mb-3'>Итог</h2>
            <p className='text-mute leading-relaxed text-sm'>
              Внедрение ИИ в бизнес работает, когда оно начинается с одного
              процесса и замера «до». Дальше идут шесть этапов: аудит, замер,
              данные, пилот, оценка и масштабирование. ИИ-агентов стоит
              подключать после того, как простые сценарии показали эффект, а
              риски по данным и 152-ФЗ закрыты заранее. Если ваш сайт и заявки
              ещё не собраны в единую систему, начать можно с{' '}
              <Link
                href={ROUTES.services}
                className='text-ink hover:text-mute underline underline-offset-2'
              >
                создания сайта
              </Link>{' '}
              с правильной аналитикой и CRM-интеграцией.
            </p>
          </div>

          <div
            className='mt-10 p-8 sm:p-10 text-center'
            style={{
              background: '#f5f5f5'
            }}
          >
            <h2 className='text-2xl font-medium text-ink mb-3'>
              Хотите внедрить ИИ без потерянного бюджета?
            </h2>
            <p className='text-mute mb-8 max-w-md mx-auto'>
              Я разрабатываю и внедряю автоматизацию под ключ: от аудита
              процесса до рабочего ИИ-агента, подключённого к вашим системам.
              Работаю удалённо с клиентами из любого города. Первый разбор
              задачи - бесплатно.
            </p>
            <div className='flex flex-col sm:flex-row items-center justify-center gap-3'>
              <a
                href='https://t.me/vitalyvronsky'
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-ink transition-all'
                style={{
                  ...ctaStyle
                }}
              >
                Написать в Telegram →
              </a>
              <Link
                href={ROUTES.brief}
                className='inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-ink border border-line transition-all hover:bg-soft'
              >
                Заполнить бриф
              </Link>
            </div>
          </div>

          <div className='mt-12 pt-8 border-t border-line flex flex-wrap gap-6'>
            <Link
              href={ROUTES.home}
              className='inline-flex items-center gap-2 text-sm text-mute hover:text-ink transition-colors'
            >
              <svg width='16' height='16' viewBox='0 0 16 16' fill='none'>
                <path
                  d='M10 12L6 8l4-4'
                  stroke='currentColor'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
              На главную
            </Link>
            <Link
              href={BLOG_ROUTES.avtomatizaciyaBiznesa}
              className='inline-flex items-center gap-2 text-sm text-mute hover:text-ink transition-colors'
            >
              Читать: автоматизация бизнеса
              <svg width='16' height='16' viewBox='0 0 16 16' fill='none'>
                <path
                  d='M6 4l4 4-4 4'
                  stroke='currentColor'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}
