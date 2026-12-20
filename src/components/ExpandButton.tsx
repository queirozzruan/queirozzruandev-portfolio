export default function ExpandButton({
  expanded,
  onToggle,
  controls,
  more,
  less,
}: {
  expanded: boolean
  onToggle: () => void
  controls: string
  more: string
  less: string
}) {
  return (
    <button
      className="expand-button"
      aria-expanded={expanded}
      aria-controls={controls}
      onClick={onToggle}
    >
      {expanded ? less : more}
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="m4 6 4 4 4-4" />
      </svg>
    </button>
  )
}
