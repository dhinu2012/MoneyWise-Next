import { describe, expect, it } from 'vitest'
import { primaryRoutes, routeFromHash, routeHref } from './routes'
import type { Route } from './routes'

describe('shell routes', () => {
  it.each<Route>([...primaryRoutes, 'settings'])('opens %s from its fragment', (route) => {
    expect(routeFromHash(routeHref(route))).toBe(route)
  })

  it.each(['', '#anything', '#/unknown', '#/plan/purchase'])('falls back to Home for %s', (hash) => {
    expect(routeFromHash(hash)).toBe('home')
  })
})
