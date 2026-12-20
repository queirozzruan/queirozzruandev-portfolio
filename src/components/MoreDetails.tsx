import type { ReactNode } from 'react'

export default function MoreDetails({
  more,
  less,
  children,
}: {
  more: string
  less: string
  children: ReactNode
}) {
  return (
    <details className="more-details">
      <summary>
        <span className="when-closed">{more}</span>
        <span className="when-open">{less}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d="m4 6 4 4 4-4" />
        </svg>
      </summary>
      <div className="more-details-content">{children}</div>
    </details>
  )
}
