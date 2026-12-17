export function formatDuration(value) {
  const totalSeconds = Number.parseInt(value, 10)
  if (Number.isNaN(totalSeconds)) throw new TypeError(`Invalid duration: ${value}`)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = String(totalSeconds % 60).padStart(2, '0')
  return `${minutes}:${seconds}`
}
