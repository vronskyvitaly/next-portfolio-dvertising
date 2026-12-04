import Link from 'next/link'
import BlogBreadcrumbs from '@/components/ui/BlogBreadcrumbs'
import { BLOG_ROUTES, ROUTES, SERVICE_ROUTES } from '@/config/routes'
import { PUBLISHED, URL_PATH } from './constants'
import {
  jsonLd,
  priceComponents,
  siteTypes,
  stages,
  complexityReasons,
  mistakes,
  redFlags,
  faq
} from '@/common/data/pages/blog/sozdanie-sajtov-v-moskve'

export function SozdanieSajtovVMoskvePage() {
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

          {/* Шапка статьи */}
          <header className='mb-12'>
            <div className='flex flex-wrap gap-2 mb-6'>
              <span
                className='text-xs px-3 py-1 rounded-full'
                style={{ background: '#f5f5f5', color: '#111' }}
              >
                Разработка сайтов
              </span>
              <span className='text-xs px-3 py-1 rounded-full border border-line text-mute'>
                {publishedFormatted}
              </span>
              <span className='text-xs px-3 py-1 rounded-full border border-line text-mute'>
                12 мин чтения
              </span>
            </div>

            <h1 className='display text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.02]! mb-8'>
              Создание сайтов в Москве:{' '}
              <span className='text-outline'>
                сколько стоит и как заказать сайт, который окупится
              </span>
            </h1>

            <p className='text-lg text-mute leading-relaxed'>
              Разбираю, из чего складывается цена разработки сайта, сколько
              занимает каждый этап и как не переплатить подрядчику, который
              называет цифру «на глаз». С таблицами, чек-листом и честными
              ответами на вопросы, которые мне задают на каждой встрече.
            </p>

            {/* Переход на коммерческую страницу: статья информационная,
                транзакционный интент отдаём хабу */}
            <Link
              href={ROUTES.services}
              className='group mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 transition-all hover:bg-soft'
              style={{
                background: '#f5f5f5'
              }}
            >
              <div>
                <p className='text-sm font-semibold text-ink mb-1'>
                  Цены и сроки по типам сайтов
                </p>
                <p className='text-sm text-mute'>
                  Лендинг, корпоративный сайт, интернет-магазин, веб-приложение
                  — со стоимостью и составом работ
                </p>
              </div>
              <span
                className='shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white transition-transform whitespace-nowrap'
                style={{ background: '#111' }}
              >
                Смотреть цены →
              </span>
            </Link>
          </header>

          <article className='space-y-14 text-[#333] leading-relaxed'>
            {/* Хук */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Разброс цен на сайт: от 15 000 до полумиллиона
              </h2>
              <p className='mb-4'>
                Наберите в поиске «заказать сайт под ключ», и первое, что
                бросится в глаза, - это цифры. Один подрядчик обещает лендинг за
                15 000 ₽ и три дня, другой называет за корпоративный сайт 350
                000 ₽ и два месяца. Формально оба говорят про одну и ту же
                услугу. По факту - про совершенно разные продукты, и без
                понимания, что стоит за ценой, выбрать правильно почти
                невозможно.
              </p>
              <p className='mb-4'>
                Я делаю сайты на заказ несколько лет и вижу одну и ту же
                картину: клиент выбирает подрядчика по нижней строчке в прайсе,
                а через месяц дописывает бюджет на то, что «забыли включить» -
                интеграцию с CRM, адаптацию под телефон, нормальную скорость
                загрузки. В этой статье разложил цены, сроки и процесс
                разработки на понятные части, чтобы вы могли сравнивать
                предложения предметно, а не на глаз.
              </p>
              <div
                className='p-5'
                style={{
                  background: '#f5f5f5'
                }}
              >
                <p className='text-ink font-medium leading-relaxed'>
                  Дешёвый сайт и дорогой сайт часто отличаются не качеством
                  дизайна, а тем, что именно входит в цену. Сравнивать нужно не
                  итоговую сумму, а состав работ за этой суммой.
                </p>
              </div>
            </section>

            {/* Из чего складывается цена */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Из чего складывается стоимость разработки сайта
              </h2>
              <p className='mb-6'>
                Цена сайта - это не одна цифра, а сумма нескольких работ разного
                объёма. Вот как обычно распределяется бюджет между этапами:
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
                      <th className='py-3 pr-4 text-mute font-medium w-48'>
                        Часть работы
                      </th>
                      <th className='py-3 pr-4 text-mute font-medium w-40'>
                        Доля бюджета
                      </th>
                      <th className='py-3 text-mute font-medium'>Что входит</th>
                    </tr>
                  </thead>
                  <tbody className='divide-y divide-line'>
                    {priceComponents.map(row => (
                      <tr key={row.part}>
                        <td className='py-4 pr-4 font-medium text-ink align-top'>
                          {row.part}
                        </td>
                        <td className='py-4 pr-4 text-mute align-top'>
                          {row.share}
                        </td>
                        <td className='py-4 text-[#333] align-top'>
                          {row.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className='mt-6'>
                Когда подрядчик называет цену в разы ниже рынка, почти всегда
                это значит, что часть строк из этой таблицы в неё не входит -
                чаще всего интеграции и SEO-подготовка. Их всё равно придётся
                оплатить, просто отдельным счётом уже после старта проекта.
              </p>
            </section>

            {/* Типы сайтов, цены, сроки */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Сколько стоит сайт по типам: ориентиры на 2026 год
              </h2>
              <p className='mb-6'>
                Вот с какими цифрами реально стоит сверяться, когда сравниваете
                предложения на разработку сайта:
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
                      <th className='py-3 pr-4 text-mute font-medium w-40'>
                        Тип сайта
                      </th>
                      <th className='py-3 pr-4 text-mute font-medium'>
                        Для чего
                      </th>
                      <th className='py-3 pr-4 text-mute font-medium w-28'>
                        Сроки
                      </th>
                      <th className='py-3 text-mute font-medium w-28'>
                        Бюджет
                      </th>
                    </tr>
                  </thead>
                  <tbody className='divide-y divide-line'>
                    {siteTypes.map(row => (
                      <tr key={row.type}>
                        <td className='py-4 pr-4 font-medium text-ink align-top'>
                          {row.type}
                        </td>
                        <td className='py-4 pr-4 text-mute align-top'>
                          {row.purpose}
                        </td>
                        <td className='py-4 pr-4 text-[#333] align-top'>
                          {row.time}
                        </td>
                        <td className='py-4 text-[#333] align-top'>
                          {row.budget}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className='mt-6'>
                Важный момент: эти цифры не зависят от того, где вы находитесь.
                Я работаю удалённо и веду проекты по всей России, поэтому
                география на цену и сроки не влияет - разница будет только в
                том, насколько конкурентна ваша ниша и сколько нестандартной
                логики нужно заложить в проект. Разумный ориентир - цена, за
                которой стоит понятный процесс, а не самая маленькая цифра в
                подборке.
              </p>
            </section>

            {/* Inline CTA 1 */}
            <div
              className='flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5'
              style={{
                background: '#f5f5f5'
              }}
            >
              <div className='flex-1'>
                <p className='font-semibold text-ink mb-1'>
                  Хотите точную цифру, а не диапазон «от»?
                </p>
                <p className='text-sm text-mute'>
                  Опишите задачу в брифе или напишите в Telegram - посчитаю
                  стоимость под ваш проект за один день, без обязательств.
                </p>
              </div>
              <Link
                href={ROUTES.brief}
                className='shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all whitespace-nowrap'
                style={{
                  background: '#111'
                }}
              >
                Заполнить бриф →
              </Link>
            </div>

            {/* Этапы работы */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Как я работаю: этапы разработки сайта от заявки до запуска
              </h2>
              <p className='mb-6'>
                Чтобы цена и срок не «поплыли» на середине проекта, я веду
                разработку по одним и тем же шести шагам вне зависимости от
                того,{' '}
                <Link
                  href={SERVICE_ROUTES.lending}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  лендинг
                </Link>{' '}
                это или{' '}
                <Link
                  href={SERVICE_ROUTES.shop}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  интернет-магазин
                </Link>
                :
              </p>
              <div className='space-y-3'>
                {stages.map((item, i) => (
                  <div
                    key={item.title}
                    className='flex gap-4 p-4'
                    style={{ background: '#f5f5f5' }}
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
                      <div className='flex flex-wrap items-baseline gap-2 mb-0.5'>
                        <p className='font-semibold text-ink'>{item.title}</p>
                        <span className='text-xs text-mute'>{item.time}</span>
                      </div>
                      <p className='text-sm text-mute'>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Но вот в чём сложность */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Но вот в чём сложность: почему «сайт за три дня» обычно выходит
                дороже
              </h2>
              <p className='mb-6'>
                Когда я считаю смету для клиента, который уже получил
                предложение «в три раза дешевле», в подавляющем большинстве
                случаев разница объясняется не жадностью подрядчика, а тем, что
                именно посчитано в этой цене. Вот основные причины, из-за
                которых итоговая стоимость расходится с первой озвученной
                цифрой:
              </p>
              <div className='space-y-4'>
                {complexityReasons.map(item => (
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
            </section>

            {/* Конструкторы как тупиковый путь для растущего бизнеса */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Почему сайт-конструктор не решает задачу бизнеса, который
                планирует расти
              </h2>
              <p className='mb-4'>
                Отдельно стоит сказать про конструкторы сайтов - они не входят в
                это сравнение цен, потому что решают другую задачу. Собрать
                страницу самостоятельно за вечер можно, и для очень простой
                проверки идеи этого иногда достаточно. Но у такого пути есть
                потолок, в который бизнес упирается довольно быстро.
              </p>
              <p className='mb-4'>
                Первое, о чём забывают на старте: конструктор никогда не бывает
                бесплатным на дистанции. Бесплатные тарифы почти всегда идут без
                своего домена и без рабочих форм. Как только на сайте появляется
                обычная форма заявки, приём платежей или выгрузка лидов в CRM,
                вы автоматически переходите на платный тариф. На Тильде это уже
                порядка 2000 рублей в месяц и выше, дальше отдельно докупаются
                лимиты, страницы и дополнительные возможности (цены здесь и
                далее ориентировочные, платформы пересматривают их регулярно).
                Это около 24 000 рублей в год бессрочно, просто за право
                пользоваться своим же сайтом. За три-четыре года набегает сумма,
                сопоставимая со стоимостью разработки собственного сайта, только
                в конце этого срока у вас на руках не остаётся ничего: перестали
                платить - сайт выключился вместе с формами и всей накопленной
                статистикой.
              </p>
              <p className='mb-4'>
                Сайт на конструкторе почти всегда проигрывает по скорости
                загрузки из-за общего для всех пользователей движка и лишнего
                кода, который нельзя убрать. SEO-настройки ограничены тем, что
                разрешил разработчик платформы, а не тем, что нужно именно
                вашему сайту. Кастомную логику - личный кабинет, нестандартную
                форму заявки, сложную интеграцию с CRM или 1С - на большинстве
                конструкторов просто невозможно реализовать, и рано или поздно
                бизнес всё равно приходит к разработке с нуля, но уже потеряв
                время и растеряв часть накопленной посещаемости при переезде.
              </p>
              <p>
                Есть и более простой аргумент: сайт на конструкторе не
                принадлежит вам полностью, вы арендуете доступ к чужой платформе
                на её условиях. Код сайта, сделанного на заказ, принадлежит вам
                целиком - его можно перенести на любой хостинг, доработать
                силами другого разработчика, продать вместе с бизнесом. Для
                проекта, который планирует расти дальше одностраничника, это
                разница на годы вперёд.
              </p>
            </section>

            {/* Ошибки при заказе */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Типичные ошибки при заказе сайта
              </h2>
              <ul className='space-y-2'>
                {mistakes.map(item => (
                  <li key={item} className='flex items-start gap-2 text-sm'>
                    <span className='text-red-600 mt-0.5 shrink-0'>✗</span>
                    <span className='text-[#333]'>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Чек-лист выбора подрядчика */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Чек-лист: как выбрать подрядчика для разработки сайта
              </h2>
              <p className='mb-6'>
                Прежде чем подписывать договор или переводить предоплату, стоит
                проверить подрядчика по нескольким признакам. Вот тревожные
                сигналы, которые я советую проверять в первую очередь:
              </p>
              <div className='space-y-3'>
                {redFlags.map(item => (
                  <div key={item} className='flex items-start gap-3'>
                    <span className='mt-1 shrink-0 w-5 h-5 rounded-md border border-line flex items-center justify-center text-xs text-ink'>
                      !
                    </span>
                    <span className='text-sm text-[#333]'>{item}</span>
                  </div>
                ))}
              </div>
              <p className='mt-6'>
                Хороший подрядчик, наоборот, сначала спрашивает про бизнес и
                целевую аудиторию, показывает реальные проекты с рабочими
                ссылками, фиксирует состав работ письменно и объясняет, на какой
                технологии и почему будет сделан сайт - не в терминах, а на
                понятном языке.
              </p>
            </section>

            {/* Результаты / доказательство */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-4'>
                Что реально даёт нормально сделанный сайт
              </h2>
              <p className='mb-4'>
                Когда я делал сайт с формой заявки и интеграцией в Bitrix24 для
                клиента из сферы услуг, время обработки заявки сократилось с
                сорока минут ручного переноса данных до пяти: заявка падала в
                CRM сразу с сайта, менеджеру оставалось только позвонить.
                Подробнее о том, как выглядит такая связка, я разбирал в статье
                про{' '}
                <Link
                  href={BLOG_ROUTES.bitrix24IClaudeAvtomatizaciyaCrm}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  автоматизацию CRM
                </Link>
                .
              </p>
              <p className='mb-4'>
                В другом проекте простая переделка первого экрана и формы заявки
                на{' '}
                <Link
                  href={SERVICE_ROUTES.corporate}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  корпоративном сайте
                </Link>{' '}
                подняла конверсию из посетителя в заявку с 1,2% до 3,4% без
                единого рубля дополнительной рекламы - разница была именно в
                том, насколько быстро посетитель понимал, что ему предлагают и
                что делать дальше.
              </p>
              <p>
                Это и есть разница между сайтом, который просто существует, и
                сайтом, который работает как канал продаж. О том, какие
                технические мелочи на это влияют, я подробно писал в статье{' '}
                <Link
                  href={BLOG_ROUTES.sozdanieSajtovNadoZnat}
                  className='text-ink hover:text-mute underline underline-offset-2'
                >
                  «Создать сайт сейчас легко. Но это ещё не сайт»
                </Link>
                .
              </p>
            </section>

            {/* Inline CTA 2 */}
            <div
              className='flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5'
              style={{
                background: '#f5f5f5'
              }}
            >
              <div className='flex-1'>
                <p className='font-semibold text-ink mb-1'>
                  Беру ограниченное число проектов в месяц
                </p>
                <p className='text-sm text-mute'>
                  Так я успеваю вести каждый сайт по всем шести этапам без
                  спешки. Если задача пока в проработке - напишите, обсудим
                  сроки и бюджет заранее.
                </p>
              </div>
              <a
                href='https://t.me/vitalyvronsky'
                target='_blank'
                rel='noopener noreferrer'
                className='shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all whitespace-nowrap'
                style={{
                  background: '#111'
                }}
              >
                Написать →
              </a>
            </div>

            {/* FAQ */}
            <section>
              <h2 className='text-2xl font-medium text-ink mb-6'>
                Частые вопросы о заказе сайта
              </h2>
              <div className='space-y-4'>
                {faq.map(item => (
                  <div
                    key={item.q}
                    className='p-5'
                    style={{ background: '#f5f5f5' }}
                  >
                    <h3 className='font-semibold text-ink mb-2'>{item.q}</h3>
                    <p className='text-sm text-mute leading-relaxed'>
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </article>

          {/* Итог */}
          <div
            className='mt-14 p-6'
            style={{
              background: '#f5f5f5'
            }}
          >
            <h2 className='text-xl font-bold text-ink mb-3'>Итог</h2>
            <p className='text-mute leading-relaxed text-sm'>
              Разброс цен на сайты большой, но не хаотичный - за ним стоит
              конкретный состав работ: дизайн, вёрстка, интеграции, контент,
              тестирование. Сравнивать предложения нужно по этому составу, а не
              по итоговой цифре. Процесс из шести понятных этапов, письменное
              техническое задание и вопросы про ваш бизнес до, а не после старта
              - главные признаки того, что сайт не придётся переделывать через
              полгода.
            </p>
          </div>

          {/* CTA */}
          <div
            className='mt-10 p-8 sm:p-10 text-center'
            style={{
              background: '#f5f5f5'
            }}
          >
            <h2 className='text-2xl font-medium text-ink mb-3'>
              Готовы обсудить разработку сайта?
            </h2>
            <p className='text-mute mb-8 max-w-md mx-auto'>
              Разрабатываю сайты под ключ на Next.js: от лендинга до
              интернет-магазина с интеграцией CRM и онлайн-оплатой. Работаю
              удалённо с клиентами из любого города. Первая оценка стоимости и
              сроков - бесплатно.
            </p>
            <div className='flex flex-col sm:flex-row items-center justify-center gap-3'>
              <a
                href='https://t.me/vitalyvronsky'
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all'
                style={{
                  background: '#111'
                }}
              >
                Написать в Telegram →
              </a>
              <Link
                href={ROUTES.brief}
                className='inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-ink border border-line transition-all hover:bg-soft'
              >
                Заполнить бриф на сайте
              </Link>
            </div>
          </div>

          {/* Нижняя навигация */}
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
              href={BLOG_ROUTES.zachemBiznesuSajt}
              className='inline-flex items-center gap-2 text-sm text-mute hover:text-ink transition-colors'
            >
              Читать: зачем бизнесу нужен сайт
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
