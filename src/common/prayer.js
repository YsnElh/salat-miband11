const R = Math.PI / 180
const sin = d => Math.sin(d * R), cos = d => Math.cos(d * R), tan = d => Math.tan(d * R)
const fix = (a, m) => ((a % m) + m) % m

function sun(jd) {
  const D = jd - 2451545.0
  const g = fix(357.529 + 0.98560028 * D, 360)
  const q = fix(280.459 + 0.98564736 * D, 360)
  const L = fix(q + 1.915 * sin(g) + 0.020 * sin(2 * g), 360)
  const e = 23.439 - 0.00000036 * D
  const ra = fix(Math.atan2(cos(e) * sin(L), cos(L)) / R / 15, 24)
  return { decl: Math.asin(sin(e) * sin(L)) / R, eqt: fix(q / 15 - ra + 12, 24) - 12 }
}

// Returns 6 Date objects: Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha
export function times(day, c) {
  const utc = Date.UTC(day.getFullYear(), day.getMonth(), day.getDate())
  const s = sun(utc / 86400000 + 2440587.5 + 0.5 - c.lng / 360)
  const noon = 12 - c.lng / 15 - s.eqt // hours UTC
  const hourAngle = alt =>
    Math.acos((sin(alt) - sin(c.lat) * sin(s.decl)) / (cos(c.lat) * cos(s.decl))) / R / 15
  const asrAlt = Math.atan(1 / (c.asrFactor + tan(Math.abs(c.lat - s.decl)))) / R
  const sunset = noon + hourAngle(-0.833)
  const h = [
    noon - hourAngle(-c.fajrAngle),
    noon - hourAngle(-0.833),
    noon,
    noon + hourAngle(asrAlt),
    sunset,
    c.ishaMinutes ? sunset + c.ishaMinutes / 60 : noon + hourAngle(-c.ishaAngle)
  ]
  return h.map((v, i) => new Date(utc + Math.round(v * 60 + c.adjust[i]) * 60000))
}
