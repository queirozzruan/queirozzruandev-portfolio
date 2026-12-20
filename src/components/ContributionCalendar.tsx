import { useCallback, useEffect, useRef, useState } from 'react'
import type { Translation, Language } from '../i18n/translations'

type Day = { date: string; count: number; level: number }
const endpoint = 'https://github-contributions-api.jogruber.de/v4/queirozzruan?y=last'
const refreshInterval = 5 * 60 * 1000

function parseDays(value: unknown): Day[] {
  if (!value || typeof value !== 'object' || !('contributions' in value))
    throw new Error('Invalid calendar')
  const days = value.contributions
  if (!Array.isArray(days) || !days.length) throw new Error('Empty calendar')
  return days
    .map((day: Day) => {
      if (
        !day ||
        !/^\d{4}-\d{2}-\d{2}$/.test(day.date) ||
        !Number.isFinite(Date.parse(day.date)) ||
        !Number.isInteger(day.count) ||
        day.count < 0 ||
        !Number.isInteger(day.level) ||
        day.level < 0 ||
        day.level > 4
      ) {
        throw new Error('Invalid contribution day')
      }
      return { date: day.date, count: day.count, level: day.level }
    })
    .sort((a, b) => a.date.localeCompare(b.date))
}

export default function ContributionCalendar({
  text,
  language,
}: {
  text: Translation
  language: Language
}) {
  const [days, setDays] = useState<Day[]>([])
  const [failed, setFailed] = useState(false)
  const activeRequest = useRef<AbortController | null>(null)
  const lastAttempt = useRef(0)
  const refresh = useCallback(async () => {
    if (activeRequest.current) return
    const controller = new AbortController()
    activeRequest.current = controller
    lastAttempt.current = Date.now()
    const timeout = window.setTimeout(() => controller.abort(), 15000)
    try {
      const response = await fetch(endpoint, { signal: controller.signal })
      if (!response.ok) throw new Error('Could not load contributions')
      const data = parseDays(await response.json())
      if (controller.signal.aborted) return
      setDays(data)
      setFailed(false)
    } catch {
      if (activeRequest.current === controller) setFailed(true)
    } finally {
      window.clearTimeout(timeout)
      if (activeRequest.current === controller) activeRequest.current = null
    }
  }, [])

  useEffect(() => {
    void refresh()
    function whenVisible() {
      if (!document.hidden && Date.now() - lastAttempt.current > 60000) void refresh()
    }
    const interval = window.setInterval(() => {
      if (!document.hidden) void refresh()
    }, refreshInterval)
    document.addEventListener('visibilitychange', whenVisible)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener('visibilitychange', whenVisible)
      const request = activeRequest.current
      activeRequest.current = null
      request?.abort()
    }
  }, [refresh])

  const total = new Intl.NumberFormat(language).format(
    days.reduce((sum, day) => sum + day.count, 0),
  )
  const weeks: (Day | null)[][] = []
  let week: (Day | null)[] = Array(7).fill(null)
  for (const day of days) {
    const weekday = new Date(day.date + 'T00:00:00Z').getUTCDay()
    if (weekday === 0 && week.some(Boolean)) {
      weeks.push(week)
      week = Array(7).fill(null)
    }
    week[weekday] = day
  }
  if (week.some(Boolean)) weeks.push(week)

  return (
    <div className="contribution-calendar">
      <div className="contribution-heading">
        <h3>{text.contributions}</h3>
        {days.length > 0 && (
          <span>
            {total} {text.contributionCount}
          </span>
        )}
      </div>
      {!days.length && !failed && (
        <p className="calendar-status" role="status">
          {text.calendarLoading}
        </p>
      )}
      {days.length > 0 && (
        <>
          <div className="contribution-scroll">
            <div
              className="contribution-grid"
              role="img"
              aria-label={total + ' ' + text.contributionCount}
            >
              {weeks.map((week, index) => (
                <div className="contribution-week" key={index} aria-hidden="true">
                  {week.map((day, weekday) => (
                    <span
                      key={weekday}
                      className={
                        'contribution-cell ' +
                        (day ? 'contribution-level-' + day.level : 'contribution-empty')
                      }
                      title={
                        day
                          ? new Intl.DateTimeFormat(language, {
                              dateStyle: 'medium',
                              timeZone: 'UTC',
                            }).format(new Date(day.date + 'T00:00:00Z')) +
                            ': ' +
                            day.count
                          : undefined
                      }
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="contribution-legend" aria-hidden="true">
            <span>{text.less}</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <span key={level} className={'contribution-cell contribution-level-' + level} />
            ))}
            <span>{text.more}</span>
          </div>
        </>
      )}
      {failed && (
        <p className="calendar-status" role="status">
          {text.calendarError} <button onClick={() => void refresh()}>{text.calendarRetry}</button>
        </p>
      )}
      <div className="contribution-caption">
        <span>{days.length > 0 ? text.calendarAutomatic : ''}</span>
        <a href="https://github.com/queirozzruan?tab=overview" target="_blank" rel="noreferrer">
          {text.viewGitHub} ↗
        </a>
      </div>
    </div>
  )
}
