import { fetchBestRoutes } from '../model/mapRoutes.js'

export async function getBestRoutes({ aliases, ...config }) {
  const routesResponse = await fetchBestRoutes(config)

  const routes = routesResponse.routes ?? []
  return routes.map(route => ({
    ...route,
    alias: aliases[route.description] ?? null,
    durationSeconds: Number.parseInt(route.duration, 10),
  }))
}
