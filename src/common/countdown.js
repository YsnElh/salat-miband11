// Select the current adhan grace period and the next event from sorted times.
// Sunrise participates as a next event but never as an adhan with elapsed time.
export function countdownState(now, all) {
  const recent = all.filter(p => p.i !== 1 && now >= p.t && now - p.t < 30 * 60000).pop()
  const next = all.find(p => p.t > now)
  const current = recent || next
  return { recent, next, current, passed: !!recent, sunriseNext: !recent && !!next && next.i === 1 }
}
