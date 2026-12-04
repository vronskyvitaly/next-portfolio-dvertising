'use client'

import Link from 'next/link'
import { useState, useEffect, useCallback } from 'react'
import { LEGAL_ROUTES, ROUTES } from '@/config/routes'
import {
  type QuestionSection,
  BOT_SECTIONS,
  AI_SECTIONS,
  AUTOMATION_SECTIONS,
  OTHER_SECTIONS,
  QUESTION_SECTIONS,
  type Question,
  PROJECT_TYPES
} from '@/common/data/pages/brief'

type Step =
  | 'login'
  | 'name'
  | 'dashboard'
  | 'project-type'
  | 'questions'
  | 'success'

interface UserData {
  email: string
  firstName: string
  lastName: string
}

interface BriefRecord {
  id: number
  project_type: string
  answers: Record<string, string>
  submitted: boolean
  archived: boolean
  updated_at: string
}

function getSections(projectType: string): QuestionSection[] {
  if (projectType === 'bot') return BOT_SECTIONS
  if (projectType === 'ai') return AI_SECTIONS
  if (projectType === 'automation') return AUTOMATION_SECTIONS
  if (projectType === 'other') return OTHER_SECTIONS
  return QUESTION_SECTIONS
}

function getQuestions(projectType: string): Question[] {
  return getSections(projectType).flatMap(s => s.questions)
}

function calcProgress(
  projectType: string,
  answers: Record<string, string>
): number {
  const qs = getQuestions(projectType)
  if (!qs.length) return 0
  const filled = qs.filter(q => answers[q.id]?.trim()).length
  return Math.round((filled / qs.length) * 100)
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long'
  })
}

export function BriefPage() {
  const [step, setStep] = useState<Step>('login')
  const [user, setUser] = useState<UserData>({
    email: '',
    firstName: '',
    lastName: ''
  })
  const [emailInput, setEmailInput] = useState('')
  const [passwordInput, setPasswordInput] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sending, setSending] = useState(false)
  const [openTooltip, setOpenTooltip] = useState<string | null>(null)

  // Текущий редактируемый бриф
  const [briefId, setBriefId] = useState<number | null>(null)
  const [projectType, setProjectType] = useState('')
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [sectionIndex, setSectionIndex] = useState(0)

  // Список всех брифов для дашборда
  const [briefs, setBriefs] = useState<BriefRecord[]>([])
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const [briefFilter, setBriefFilter] = useState<
    'all' | 'active' | 'sent' | 'archive'
  >('all')

  const loadUserBriefs = useCallback(async (email: string) => {
    const res = await fetch(
      `/api/brief/user?email=${encodeURIComponent(email)}`
    )
    const data = await res.json()
    if (data.user) {
      setUser({
        email: data.user.email,
        firstName: data.user.firstName,
        lastName: data.user.lastName
      })
      setBriefs(data.briefs ?? [])
    }
    return data
  }, [])

  // Восстановить сессию при загрузке.
  // localStorage доступен только после монтирования, поэтому setState здесь
  // осознанный: ленивая инициализация состояния читала бы пустое значение на
  // сервере и ломала гидратацию статически пререндеренной страницы.
  useEffect(() => {
    const savedEmail = localStorage.getItem('brief_email')
    if (!savedEmail) return
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEmailInput(savedEmail)
    setLoading(true)
    loadUserBriefs(savedEmail)
      .then(data => {
        if (data.user) setStep('dashboard')
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [loadUserBriefs])

  // Автосохранение ответов
  useEffect(() => {
    if (!briefId || !projectType) return
    const timer = setTimeout(() => {
      fetch('/api/brief/progress', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ briefId, projectType, answers })
      }).catch(() => {})
    }, 800)
    return () => clearTimeout(timer)
  }, [answers, briefId, projectType])

  async function handleLogin() {
    const email = emailInput.trim()
    const password = passwordInput
    if (!email) {
      setLoginError('Введите почту')
      return
    }
    if (!email.includes('@')) {
      setLoginError('Некорректный email')
      return
    }
    if (!password) {
      setLoginError('Введите пароль')
      return
    }
    if (password.length < 6) {
      setLoginError('Минимум 6 символов')
      return
    }
    setLoginError('')
    setLoading(true)
    try {
      const res = await fetch('/api/brief/user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()
      if (res.status === 401) {
        setLoginError('Неверный пароль')
        return
      }
      if (data.exists && data.user) {
        localStorage.setItem('brief_email', email)
        setUser({
          email: data.user.email,
          firstName: data.user.firstName,
          lastName: data.user.lastName
        })
        const d = await loadUserBriefs(email)
        setBriefs(d.briefs ?? [])
        setStep('dashboard')
      } else if (!data.exists) {
        setUser(prev => ({ ...prev, email }))
        setStep('name')
      }
    } catch {
      setLoginError('Ошибка соединения')
    } finally {
      setLoading(false)
    }
  }

  async function handleName() {
    if (!user.firstName.trim()) return
    setLoading(true)
    try {
      const res = await fetch('/api/brief/user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: user.email,
          password: passwordInput,
          firstName: user.firstName,
          lastName: user.lastName
        })
      })
      if (res.status === 409) {
        setLoginError('Этот email уже занят')
        setStep('login')
        return
      }
      const { user: u } = await res.json()
      localStorage.setItem('brief_email', user.email)
      setUser({ email: u.email, firstName: u.firstName, lastName: u.lastName })
      setBriefs([])
      setStep('dashboard')
    } catch {
      alert('Ошибка соединения')
    } finally {
      setLoading(false)
    }
  }

  async function handleNewProject(type: string) {
    setProjectType(type)
    setAnswers({})
    setSectionIndex(0)
    setLoading(true)
    try {
      const res = await fetch('/api/brief/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: user.email, projectType: type })
      })
      const { briefId: id } = await res.json()
      setBriefId(id)
      setStep('questions')
    } catch {
      alert('Ошибка создания проекта')
    } finally {
      setLoading(false)
    }
  }

  async function handleDeleteBrief(briefId: number) {
    await fetch('/api/brief/progress', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ briefId })
    }).catch(() => {})
    setBriefs(prev => prev.filter(b => b.id !== briefId))
    setDeletingId(null)
  }

  async function handleArchiveBrief(briefId: number) {
    await fetch('/api/brief/progress', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ briefId, archived: true })
    }).catch(() => {})
    setBriefs(prev =>
      prev.map(b => (b.id === briefId ? { ...b, archived: true } : b))
    )
  }

  function handleContinueBrief(brief: BriefRecord) {
    setBriefId(brief.id)
    setProjectType(brief.project_type)
    setAnswers(brief.answers ?? {})
    setSectionIndex(0)
    setStep('questions')
  }

  async function handleBackToDashboard() {
    // Сохранить немедленно, не дожидаясь debounce
    if (briefId && projectType) {
      await fetch('/api/brief/progress', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ briefId, projectType, answers })
      }).catch(() => {})
    }
    // Обновить список брифов из БД
    const data = await loadUserBriefs(user.email).catch(() => ({ briefs: [] }))
    setBriefs((data as { briefs: BriefRecord[] }).briefs ?? [])
    setStep('dashboard')
  }

  async function handleSubmit() {
    setSending(true)
    try {
      // Сохранить последние ответы перед отправкой
      await fetch('/api/brief/progress', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ briefId, projectType, answers })
      })
      await fetch('/api/brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ briefId })
      })
      // Обновить список брифов
      const data = await loadUserBriefs(user.email)
      setBriefs(data.briefs ?? [])
      setStep('success')
    } catch {
      alert('Ошибка отправки. Попробуйте ещё раз.')
    } finally {
      setSending(false)
    }
  }

  const sections = getSections(projectType)
  const progress = calcProgress(projectType, answers)
  const currentSection = sections[sectionIndex]
  const isFirstSection = sectionIndex === 0
  const isLastSection = sectionIndex === sections.length - 1

  const STEPS_MAP: Record<Step, number> = {
    login: 1,
    name: 2,
    dashboard: 2,
    'project-type': 3,
    questions: 4,
    success: 4
  }
  const totalSteps = 4
  const currentStep = STEPS_MAP[step] ?? 1

  return (
    <div
      className='flex flex-col items-center justify-center px-4 py-16 sm:py-24'
    >

      <div className='w-full max-w-xl relative'>
        <Link
          href={ROUTES.home}
          className='inline-flex items-center gap-2 mb-8 text-sm text-mute hover:text-ink transition-colors'
        >
          <svg width='16' height='16' viewBox='0 0 16 16' fill='none'>
            <path
              d='M10 12L6 8l4-4'
              stroke='currentColor'
              strokeWidth='1.5'
              strokeLinecap='round'
            />
          </svg>
          На главную
        </Link>

        {/* Progress bar */}
        {step !== 'success' && step !== 'dashboard' && (
          <div className='mb-8'>
            <div className='flex items-center justify-between mb-2'>
              <span className='text-xs text-mute'>
                Шаг {currentStep} из {totalSteps}
              </span>
              <span className='text-xs text-mute'>
                {Math.round((currentStep / totalSteps) * 100)}%
              </span>
            </div>
            <div className='h-1 bg-soft rounded-full overflow-hidden'>
              <div
                className='h-full rounded-full transition-all duration-500'
                style={{
                  width: `${(currentStep / totalSteps) * 100}%`,
                  background: '#111'
                }}
              />
            </div>
          </div>
        )}

        <div className='p-8 border-t-2 border-ink bg-white'>
          {/* ШАГ 1: Email + пароль */}
          {step === 'login' && (
            <div>
              <div
                className='w-12 h-12 rounded-xl flex items-center justify-center mb-6'
                style={{ background: '#111' }}
              >
                <svg width='22' height='22' viewBox='0 0 24 24' fill='none'>
                  <path
                    d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'
                    stroke='white'
                    strokeWidth='2'
                    strokeLinecap='round'
                  />
                </svg>
              </div>
              <h1 className='text-2xl font-semibold text-ink mb-2'>
                Описать проект
              </h1>
              <p className='text-mute text-sm mb-8'>
                Войдите или создайте аккаунт, чтобы сохранять и продолжать с
                любого устройства
              </p>
              <div className='space-y-4'>
                <div>
                  <label className='block text-xs text-mute uppercase tracking-wider mb-2'>
                    Email
                  </label>
                  <input
                    type='email'
                    value={emailInput}
                    onChange={e => {
                      setEmailInput(e.target.value)
                      setLoginError('')
                    }}
                    onKeyDown={e => e.key === 'Enter' && handleLogin()}
                    placeholder='ivan@example.com'
                    className='w-full px-4 py-3 text-ink text-sm outline-none transition-all'
                    style={{
                      background: '#f5f5f5',
                      border: loginError
                        ? '1px solid rgba(239,68,68,0.5)'
                        : '1px solid #e5e5e5'
                    }}
                    autoFocus
                  />
                </div>
                <div>
                  <label className='block text-xs text-mute uppercase tracking-wider mb-2'>
                    Пароль
                  </label>
                  <input
                    type='password'
                    value={passwordInput}
                    onChange={e => {
                      setPasswordInput(e.target.value)
                      setLoginError('')
                    }}
                    onKeyDown={e => e.key === 'Enter' && handleLogin()}
                    placeholder='минимум 6 символов'
                    className='w-full px-4 py-3 text-ink text-sm outline-none transition-all'
                    style={{
                      background: '#f5f5f5',
                      border: loginError
                        ? '1px solid rgba(239,68,68,0.5)'
                        : '1px solid #e5e5e5'
                    }}
                  />
                  {loginError && (
                    <p className='text-xs text-red-600 mt-1'>{loginError}</p>
                  )}
                </div>
                <button
                  onClick={handleLogin}
                  disabled={loading}
                  className='w-full py-3 rounded-full font-medium text-white text-sm transition-all hover:opacity-90 disabled:opacity-60'
                  style={{ background: '#111' }}
                >
                  {loading ? 'Проверяем...' : 'Войти / Зарегистрироваться'}
                </button>
                <p
                  className='text-xs leading-relaxed mt-4'
                  style={{ color: '#6b6b6b' }}
                >
                  Нажимая кнопку, вы подтверждаете, что являетесь
                  правообладателем предоставляемых материалов и информации,
                  даёте{' '}
                  <a
                    href={LEGAL_ROUTES.personalDataConsent}
                    target='_blank'
                    rel='noopener noreferrer'
                    style={{ color: '#111', textDecoration: 'underline' }}
                  >
                    согласие на обработку персональных данных
                  </a>{' '}
                  в целях подготовки коммерческого предложения в соответствии с{' '}
                  <a
                    href={LEGAL_ROUTES.privacyPolicy}
                    target='_blank'
                    rel='noopener noreferrer'
                    style={{ color: '#111', textDecoration: 'underline' }}
                  >
                    Политикой конфиденциальности
                  </a>{' '}
                  и Федеральным законом&nbsp;№&nbsp;152-ФЗ «О персональных
                  данных».
                </p>
              </div>
            </div>
          )}

          {/* ШАГ 2: Имя (только для новых пользователей) */}
          {step === 'name' && (
            <div>
              <h2 className='text-2xl font-semibold text-ink mb-2'>
                Как вас зовут?
              </h2>
              <p className='text-mute text-sm mb-8'>
                Новый аккаунт: <span className='text-mute'>{user.email}</span>
              </p>
              <div className='space-y-4'>
                <div>
                  <label className='block text-xs text-mute uppercase tracking-wider mb-2'>
                    Имя
                  </label>
                  <input
                    type='text'
                    value={user.firstName}
                    onChange={e =>
                      setUser(prev => ({ ...prev, firstName: e.target.value }))
                    }
                    placeholder='Иван'
                    className='w-full px-4 py-3 text-ink text-sm outline-none border border-transparent focus:border-ink'
                    style={{ background: '#f5f5f5' }}
                    autoFocus
                  />
                </div>
                <div>
                  <label className='block text-xs text-mute uppercase tracking-wider mb-2'>
                    Фамилия{' '}
                    <span className='text-mute normal-case'>
                      (необязательно)
                    </span>
                  </label>
                  <input
                    type='text'
                    value={user.lastName}
                    onChange={e =>
                      setUser(prev => ({ ...prev, lastName: e.target.value }))
                    }
                    onKeyDown={e => e.key === 'Enter' && handleName()}
                    placeholder='Петров'
                    className='w-full px-4 py-3 text-ink text-sm outline-none border border-transparent focus:border-ink'
                    style={{ background: '#f5f5f5' }}
                  />
                </div>
                <div className='flex gap-3 pt-2'>
                  <button
                    onClick={() => setStep('login')}
                    className='flex-1 py-3 text-sm text-mute transition-all hover:text-ink'
                    style={{ border: '1px solid #e5e5e5' }}
                  >
                    Назад
                  </button>
                  <button
                    onClick={handleName}
                    disabled={!user.firstName.trim() || loading}
                    className='flex-2 py-3 rounded-full font-medium text-white text-sm transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed'
                    style={{ background: '#111' }}
                  >
                    {loading ? 'Создаём...' : 'Зарегистрироваться'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ДАШБОРД */}
          {step === 'dashboard' && (
            <div>
              {/* Шапка */}
              <div className='flex items-center gap-3 mb-8'>
                <div
                  className='w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0'
                  style={{ background: '#111' }}
                >
                  {user.firstName.charAt(0).toUpperCase()}
                </div>
                <div className='flex-1 min-w-0'>
                  <p className='text-ink font-semibold truncate'>
                    {user.firstName} {user.lastName}
                  </p>
                  <p className='text-xs text-mute truncate'>{user.email}</p>
                </div>
                <button
                  onClick={() => {
                    localStorage.removeItem('brief_email')
                    setStep('login')
                    setUser({ email: '', firstName: '', lastName: '' })
                  }}
                  className='text-xs text-mute hover:text-ink transition-colors'
                >
                  Выйти
                </button>
              </div>

              {/* Список проектов */}
              {briefs.length > 0 && (
                <div className='mb-6'>
                  {/* Фильтр — горизонтальный скролл */}
                  <div className='grid grid-cols-4 gap-1 mb-3'>
                    {(['all', 'active', 'sent', 'archive'] as const).map(f => {
                      const labels = {
                        all: 'Все',
                        active: 'Черновики',
                        sent: 'Отправлено',
                        archive: 'Архив'
                      }
                      const count = {
                        all: briefs.filter(b => !b.archived).length,
                        active: briefs.filter(b => !b.archived && !b.submitted)
                          .length,
                        sent: briefs.filter(b => !b.archived && b.submitted)
                          .length,
                        archive: briefs.filter(b => b.archived).length
                      }[f]
                      return (
                        <button
                          key={f}
                          onClick={() => setBriefFilter(f)}
                          className='flex flex-col items-center gap-0.5 px-1 py-1.5 text-xs transition-all cursor-pointer'
                          style={
                            briefFilter === f
                              ? {
                                  background: '#111',
                                  color: '#fff',
                                  border: '1px solid #111'
                                }
                              : {
                                  background: '#f5f5f5',
                                  color: '#6b6b6b',
                                  border: '1px solid #e5e5e5'
                                }
                          }
                        >
                          <span className='text-[11px] font-medium leading-none'>
                            {labels[f]}
                          </span>
                          <span
                            className='text-[10px] leading-none'
                            style={{
                              color: briefFilter === f ? '#bdbdbd' : '#9a9a9a'
                            }}
                          >
                            {count}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                  <div className='space-y-2 max-h-[48vh] overflow-y-auto pr-1'>
                    {briefs
                      .filter(b => {
                        if (briefFilter === 'archive') return b.archived
                        if (briefFilter === 'active')
                          return !b.archived && !b.submitted
                        if (briefFilter === 'sent')
                          return !b.archived && b.submitted
                        return !b.archived
                      })
                      .map(b => {
                        const prog = calcProgress(
                          b.project_type,
                          b.answers ?? {}
                        )
                        const pt = PROJECT_TYPES.find(
                          p => p.id === b.project_type
                        )
                        return (
                          <div
                            key={b.id}
                            className='px-3 py-2.5 transition-all'
                            style={{ background: '#f5f5f5' }}
                          >
                            {/* Строка 1: иконка + название + бейдж */}
                            <div className='flex items-center gap-2 mb-1.5'>
                              <span className='text-base shrink-0'>
                                {pt?.icon ?? '📋'}
                              </span>
                              <span className='text-ink text-sm font-medium truncate flex-1'>
                                {pt?.label ?? b.project_type}
                              </span>
                              {b.submitted ? (
                                <span
                                  className='text-[10px] px-1.5 py-0.5 rounded-full shrink-0'
                                  style={{
                                    background: '#f5f5f5',
                                    color: '#111'
                                  }}
                                >
                                  Отправлен
                                </span>
                              ) : (
                                <span
                                  className='text-[10px] px-1.5 py-0.5 rounded-full shrink-0'
                                  style={{
                                    background: '#f5f5f5',
                                    color: '#111'
                                  }}
                                >
                                  {prog}%
                                </span>
                              )}
                            </div>
                            {/* Строка 2: дата + кнопки */}
                            <div className='flex items-center justify-between pl-6'>
                              <p className='text-[11px] text-mute'>
                                {b.submitted ? 'Отправлен' : 'Изменён'}{' '}
                                {formatDate(b.updated_at)}
                              </p>
                              <div className='flex items-center gap-1.5'>
                                {b.submitted && !b.archived && (
                                  <button
                                    onClick={() => handleArchiveBrief(b.id)}
                                    className='text-[11px] px-2 py-1 transition-all hover:opacity-80 cursor-pointer'
                                    style={{
                                      background: '#f5f5f5',
                                      color: '#6b6b6b'
                                    }}
                                  >
                                    В архив
                                  </button>
                                )}
                                {b.archived && (
                                  <button
                                    onClick={async () => {
                                      await fetch('/api/brief/progress', {
                                        method: 'PUT',
                                        headers: {
                                          'Content-Type': 'application/json'
                                        },
                                        body: JSON.stringify({
                                          briefId: b.id,
                                          archived: false
                                        })
                                      }).catch(() => {})
                                      setBriefs(prev =>
                                        prev.map(x =>
                                          x.id === b.id
                                            ? { ...x, archived: false }
                                            : x
                                        )
                                      )
                                      setBriefFilter('sent')
                                    }}
                                    className='text-[11px] px-2 py-1 transition-all hover:opacity-80 cursor-pointer'
                                    style={{
                                      background: '#f5f5f5',
                                      color: '#6b6b6b'
                                    }}
                                  >
                                    Восстановить
                                  </button>
                                )}
                                {!b.submitted &&
                                  (deletingId === b.id ? (
                                    <>
                                      <span className='text-[11px] text-mute'>
                                        Удалить?
                                      </span>
                                      <button
                                        onClick={() => handleDeleteBrief(b.id)}
                                        className='text-[11px] px-2 py-1 transition-all hover:opacity-80 cursor-pointer'
                                        style={{
                                          background: '#f5f5f5',
                                          color: '#111'
                                        }}
                                      >
                                        Да
                                      </button>
                                      <button
                                        onClick={() => setDeletingId(null)}
                                        className='text-[11px] px-2 py-1 transition-all hover:opacity-80 cursor-pointer'
                                        style={{
                                          background: '#f5f5f5',
                                          color: '#6b6b6b'
                                        }}
                                      >
                                        Нет
                                      </button>
                                    </>
                                  ) : (
                                    <>
                                      <button
                                        onClick={() => setDeletingId(b.id)}
                                        className='p-1 transition-all hover:opacity-80 cursor-pointer'
                                        style={{
                                          color: '#9a9a9a',
                                          border: '1px solid #e5e5e5'
                                        }}
                                        title='Удалить'
                                      >
                                        <svg
                                          width='13'
                                          height='13'
                                          viewBox='0 0 24 24'
                                          fill='none'
                                        >
                                          <path
                                            d='M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6'
                                            stroke='currentColor'
                                            strokeWidth='1.5'
                                            strokeLinecap='round'
                                            strokeLinejoin='round'
                                          />
                                        </svg>
                                      </button>
                                      <button
                                        onClick={() => handleContinueBrief(b)}
                                        className='text-[11px] px-2.5 py-1 transition-all hover:opacity-80 cursor-pointer'
                                        style={{
                                          background: '#f5f5f5',
                                          color: '#111'
                                        }}
                                      >
                                        Открыть
                                      </button>
                                    </>
                                  ))}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                  </div>
                </div>
              )}

              {/* Новый проект */}
              <button
                onClick={() => setStep('project-type')}
                className='w-full py-3.5 rounded-full font-medium text-white text-sm transition-all hover:opacity-90 flex items-center justify-center gap-2'
                style={{ background: '#111' }}
              >
                <svg width='16' height='16' viewBox='0 0 24 24' fill='none'>
                  <path
                    d='M12 5v14M5 12h14'
                    stroke='white'
                    strokeWidth='2'
                    strokeLinecap='round'
                  />
                </svg>
                {briefs.length === 0 ? 'Описать проект' : 'Новый проект'}
              </button>
            </div>
          )}

          {/* ВЫБОР ТИПА */}
          {step === 'project-type' && (
            <div>
              <h2 className='text-2xl font-semibold text-ink mb-2'>
                Что нужно сделать?
              </h2>
              <p className='text-mute text-sm mb-6'>Выберите тип проекта</p>
              <div className='flex flex-col gap-2 sm:grid sm:grid-cols-2 sm:gap-3'>
                {PROJECT_TYPES.map(pt => (
                  <button
                    key={pt.id}
                    onClick={() => handleNewProject(pt.id)}
                    disabled={loading}
                    className='flex items-center gap-3 p-3 sm:flex-col sm:items-start sm:gap-2 sm:p-4 text-left transition-all disabled:opacity-60 cursor-pointer'
                    style={{ background: '#f5f5f5' }}
                  >
                    <span className='text-xl sm:text-2xl shrink-0'>
                      {pt.icon}
                    </span>
                    <span className='text-[#333] text-sm font-medium leading-tight'>
                      {pt.label}
                    </span>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setStep('dashboard')}
                className='mt-4 text-sm text-mute hover:text-ink transition-colors'
              >
                ← Назад
              </button>
            </div>
          )}

          {/* ВОПРОСЫ */}
          {step === 'questions' && (
            <div>
              {/* Sticky-шапка: пользователь + прогресс по секциям */}
              <div
                className='sticky top-0 z-10 -mx-8 -mt-8 px-8 pt-6 pb-4 rounded-t-2xl'
                style={{ background: '#ffffff' }}
              >
                {/* Плашка пользователя + тип */}
                <div
                  className='flex items-center gap-3 p-3 mb-4'
                  style={{ background: '#f5f5f5' }}
                >
                  <div
                    className='w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold text-white'
                    style={{ background: '#111' }}
                  >
                    {user.firstName.charAt(0).toUpperCase()}
                  </div>
                  <div className='flex-1 min-w-0'>
                    <p className='text-sm text-[#333] font-medium truncate'>
                      {user.firstName} {user.lastName}
                    </p>
                    <p className='text-xs text-mute truncate'>{user.email}</p>
                  </div>
                  <span
                    className='flex items-center gap-1.5 px-2.5 py-1 text-xs shrink-0'
                    style={{ background: '#f5f5f5', color: '#111' }}
                  >
                    {PROJECT_TYPES.find(p => p.id === projectType)?.icon}{' '}
                    {PROJECT_TYPES.find(p => p.id === projectType)?.label}
                  </span>
                </div>

                {/* Прогресс по секциям */}
                <div className='mb-2'>
                  <div className='flex items-center justify-between mb-2'>
                    <span className='text-xs text-mute'>
                      Раздел {sectionIndex + 1} из {sections.length} —{' '}
                      {currentSection.title}
                    </span>
                    <span className='text-xs text-mute'>{progress}%</span>
                  </div>
                  <div className='flex gap-1'>
                    {sections.map((_, i) => (
                      <div
                        key={i}
                        className='flex-1 h-1 rounded-full overflow-hidden'
                        style={{ background: '#f5f5f5' }}
                      >
                        <div
                          className='h-full rounded-full transition-all duration-300'
                          style={{
                            width: i <= sectionIndex ? '100%' : '0%',
                            background:
                              i < sectionIndex ? '#111' : '#6b6b6b'
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Отступ под sticky-шапкой */}
              <div className='pt-5' />

              {/* Вопросы текущего раздела */}
              <div className='space-y-5'>
                {currentSection.questions.map(q => (
                  <div key={q.id}>
                    <label className='flex items-center gap-1.5 text-xs text-mute uppercase tracking-wider mb-2'>
                      {q.label}
                      {q.required && <span className='text-ink'>*</span>}
                      <span className='relative ml-auto normal-case'>
                        <span
                          onClick={e => {
                            e.preventDefault()
                            setOpenTooltip(openTooltip === q.id ? null : q.id)
                          }}
                          className='w-4 h-4 rounded-full flex items-center justify-center text-[10px] cursor-pointer select-none'
                          style={{ background: '#f5f5f5', color: '#6b6b6b' }}
                        >
                          ?
                        </span>
                        {openTooltip === q.id && (
                          <span
                            className='absolute bottom-full right-0 mb-2 w-60 px-3 py-2.5 text-[11px] text-mute leading-relaxed z-30'
                            style={{
                              background: '#ffffff',
                              border: '1px solid #e5e5e5'
                            }}
                          >
                            Не знаете что написать — оставьте пустым или
                            напишите «не знаю». Разработчик уточнит всё при
                            созвоне.
                          </span>
                        )}
                      </span>
                    </label>
                    <textarea
                      value={answers[q.id] ?? ''}
                      onChange={e =>
                        setAnswers(prev => ({
                          ...prev,
                          [q.id]: e.target.value
                        }))
                      }
                      placeholder={q.placeholder}
                      rows={q.placeholder && q.placeholder.length > 80 ? 5 : 4}
                      className='w-full px-4 py-3 text-ink text-sm outline-none resize-none transition-all placeholder:text-[#9a9a9a] border border-transparent focus:border-ink'
                      style={{ background: '#f5f5f5' }}
                      onFocus={() => setOpenTooltip(null)}
                    />
                  </div>
                ))}
              </div>

              <div className='flex gap-3 pt-6'>
                <button
                  onClick={
                    isFirstSection
                      ? handleBackToDashboard
                      : () => setSectionIndex(i => i - 1)
                  }
                  className='flex-1 py-3 text-sm text-mute transition-all hover:text-ink'
                  style={{ border: '1px solid #e5e5e5' }}
                >
                  {isFirstSection ? 'К проектам' : '← Назад'}
                </button>
                {isLastSection ? (
                  <button
                    onClick={handleSubmit}
                    disabled={sending}
                    className='flex-2 py-3 rounded-full font-medium text-white text-sm transition-all hover:opacity-90 disabled:opacity-60'
                    style={{ background: '#111' }}
                  >
                    {sending ? 'Отправляем...' : 'Отправить бриф'}
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      if (briefId && projectType) {
                        fetch('/api/brief/progress', {
                          method: 'PUT',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({
                            briefId,
                            projectType,
                            answers
                          })
                        }).catch(() => {})
                      }
                      setSectionIndex(i => i + 1)
                    }}
                    className='flex-2 py-3 rounded-full font-medium text-white text-sm transition-all hover:opacity-90'
                    style={{ background: '#111' }}
                  >
                    Далее →
                  </button>
                )}
              </div>
            </div>
          )}

          {/* УСПЕХ */}
          {step === 'success' && (
            <div className='text-center py-4'>
              <div
                className='w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6'
                style={{ background: '#111' }}
              >
                <svg width='28' height='28' viewBox='0 0 24 24' fill='none'>
                  <path
                    d='M20 6L9 17l-5-5'
                    stroke='white'
                    strokeWidth='2.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </div>
              <h2 className='text-2xl font-semibold text-ink mb-3'>
                Бриф отправлен!
              </h2>
              <p className='text-mute text-sm mb-8 leading-relaxed'>
                Изучу задачу и отвечу лично в течение дня
              </p>
              <div className='flex flex-col gap-3'>
                <button
                  onClick={handleBackToDashboard}
                  className='py-3 rounded-full font-medium text-white text-sm transition-all'
                  style={{ background: '#111' }}
                >
                  Мои проекты
                </button>
                <a
                  href='https://t.me/vitalyvronsky'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='py-3 text-sm text-mute hover:text-ink transition-colors text-center'
                  style={{ border: '1px solid #e5e5e5' }}
                >
                  Написать в Telegram
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
