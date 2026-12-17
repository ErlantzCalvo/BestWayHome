import { formatDuration } from '../utils.js'

export function printRoutes(routes) {
  if (routes.length === 0) {
    console.log('No routes found.')
    return
  }

  const rows = routes
    .toSorted((a, b) => a.durationSeconds - b.durationSeconds)
    .map(route => ({
      name: route.alias ?? route.description,
      duration: formatDuration(`${route.durationSeconds}s`),
      distance: route.distanceMeters != null
        ? `${(route.distanceMeters / 1000).toFixed(1)} km`
        : '-',
    }))

  const nameWidth = Math.max(...rows.map(r => r.name.length), 5)

  console.log(`\nBest routes home\n`)
  for (const row of rows) {
    console.log(
      `  ${row.name.padEnd(nameWidth)}  ${row.duration.padStart(5)}  ${row.distance.padStart(7)}`
    )
  }
  console.log()
}
