export function loadConfig() {
  return {
    apiKey: required('GOOGLE_API_KEY'),
    origin: { latitude: requiredNumber('ORIGIN_LAT'), longitude: requiredNumber('ORIGIN_LON') },
    destination: { latitude: requiredNumber('DESTINATION_LAT'), longitude: requiredNumber('DESTINATION_LON') },
    aliases: parseAliases(process.env.ROUTE_ALIASES),
  }
}

function required(property) {
  if (!process.env[property]) throw new Error(`Required env variable ${property} not found.`)
  return process.env[property]
}

function requiredNumber(property) {
  const value = Number(required(property))
  if (!Number.isFinite(value)) throw new Error(`${property} must be a valid number`)
  return value
}

function parseAliases(raw) {
  try {
    const value = JSON.parse(raw ?? '{}')
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw new Error('ROUTE_ALIASES must be a JSON object')
    }
    return value
  } catch {
    throw new Error('ROUTE_ALIASES is not valid JSON')
  }
}
