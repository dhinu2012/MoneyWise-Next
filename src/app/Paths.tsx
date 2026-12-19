import { useId } from 'react'
import { ChevronRight, type LucideIcon } from 'lucide-react'
import { routeHref, routeTitles, type Route } from './routes'

export function Path({ to, icon: Icon, label = routeTitles[to], hint }: {
  to: Route
  icon: LucideIcon
  label?: string
  hint?: string | undefined
}) {
  const hintId = useId()
  return (
    <a
      href={routeHref(to)}
      className="path"
      aria-label={label}
      aria-describedby={hint ? hintId : undefined}
    >
      <Icon size={20} aria-hidden="true" />
      <span>{label}</span>
      {hint && <small id={hintId}>{hint}</small>}
      <ChevronRight size={17} aria-hidden="true" />
    </a>
  )
}
