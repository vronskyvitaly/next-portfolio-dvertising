// Значок Telegram для кнопок, которые ведут в личку: сразу видно, куда переход
export default function TelegramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg aria-hidden='true' viewBox='0 0 24 24' className={`${className} fill-current shrink-0`}>
      <path d='M21.94 4.3 18.7 19.6c-.24 1.08-.88 1.35-1.79.84l-4.94-3.64-2.38 2.29c-.26.26-.48.48-.99.48l.35-5.03 9.16-8.27c.4-.35-.09-.55-.62-.2L6.17 13.2l-4.87-1.52c-1.06-.33-1.08-1.06.22-1.57L20.55 2.8c.88-.33 1.65.2 1.39 1.5Z' />
    </svg>
  )
}
