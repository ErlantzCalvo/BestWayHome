import { getBestRoutes } from './controller/mapRoutes.js'
import { printRoutes } from './view/routesView.js'
import { loadConfig } from './config.js'
async function main() {
  const config = loadConfig()
  const routes = await getBestRoutes(config)
  printRoutes(routes)
}


main().catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
