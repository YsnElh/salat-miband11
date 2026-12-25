import assert from 'node:assert/strict'
import fs from 'node:fs'
import { times } from '../src/common/prayer.js'
import { countdownState } from '../src/common/countdown.js'
import { prayerName } from '../src/common/display.js'
import { cities } from '../src/common/config.js'

const previousTz = process.env.TZ
const city = cities.find(c => c.name === 'Casablanca')
const format = d => String(d.getUTCHours()).padStart(2, '0') + ':' + String(d.getUTCMinutes()).padStart(2, '0')

try {
  const manifest = JSON.parse(fs.readFileSync(new URL('../src/manifest.json', import.meta.url), 'utf8'))
  const ui = fs.readFileSync(new URL('../src/pages/index/index.ux', import.meta.url), 'utf8')
  assert.equal(manifest.name, 'صلاتي')
  assert.deepEqual(cities.map(c => c.displayName), ['سلا', 'الدار البيضاء'])
  assert.deepEqual(cities.map(c => c.name), ['Salé', 'Casablanca']) // persisted IDs stay stable
  assert.ok(ui.includes('{{ clock }}'))
  assert.ok(ui.includes('مضى على أذان '))
  assert.ok(ui.includes('باقي على '))
  assert.ok(ui.includes('اضغط على المدينة لتغييرها'))
  assert.ok(ui.includes('flex-direction: row-reverse'))
  console.log('PASS Arabic UI strings, RTL row order, and saved city IDs')

  assert.equal(prayerName(2, 4), 'الظهر') // Thursday
  assert.equal(prayerName(2, 5), 'الجمعة') // Friday
  assert.equal(prayerName(2, 6), 'الظهر') // Saturday, including after Friday Isha
  assert.equal(prayerName(0, 5), 'الفجر') // Friday morning countdown keeps Fajr's name
  console.log('PASS Thursday, Friday, and Saturday Dhuhr display names')

  const fajrTime = new Date('2026-12-24T05:00:00Z')
  const sunrise = new Date('2026-12-24T06:30:00Z')
  const dhuhr = new Date('2026-12-24T12:30:00Z')
  const events = [{ t: fajrTime, i: 0 }, { t: sunrise, i: 1 }, { t: dhuhr, i: 2 }]
  const beforeSunrise = countdownState(new Date(sunrise.getTime() - 1), events)
  assert.equal(beforeSunrise.current.i, 1)
  assert.equal(beforeSunrise.sunriseNext, true)
  assert.equal(beforeSunrise.passed, false)
  const atSunrise = countdownState(new Date(sunrise), events)
  assert.equal(atSunrise.current.i, 2)
  assert.equal(atSunrise.sunriseNext, false)
  assert.equal(atSunrise.passed, false)
  const afterSunrise = countdownState(new Date(sunrise.getTime() + 1), events)
  assert.equal(afterSunrise.current.i, 2)
  assert.equal(afterSunrise.sunriseNext, false)
  assert.equal(afterSunrise.passed, false)
  console.log('PASS before, at, and after sunrise countdown transitions')

  process.env.TZ = 'UTC'
  assert.equal(new Date(2026, 11, 23).getTimezoneOffset(), 0)
  const actual = times(new Date(2026, 11, 23), city).map(format)
  assert.deepEqual(actual, ['05:58', '07:29', '12:34', '15:09', '17:32', '18:51'])
  const utcInstants = times(new Date(2026, 11, 23), city).map(d => d.toISOString())
  console.log('PASS UTC+0 current calculation:', actual.join(' '))

  process.env.TZ = 'America/Los_Angeles'
  const fajr = times(new Date(2026, 11, 23), city)[0]
  assert.equal(new Date(2026, 11, 23).getTimezoneOffset(), 480)
  assert.equal(fajr.toISOString(), '2026-12-23T05:58:00.000Z')
  assert.equal(fajr.getHours(), 21)
  assert.equal(fajr.getTimezoneOffset(), 480)
  assert.deepEqual(times(new Date(2026, 11, 23), city).map(d => d.toISOString()), utcInstants)
  console.log('PASS nonzero offset same UTC instants:', fajr.toISOString(), 'getHours()=' + fajr.getHours())
} finally {
  if (previousTz === undefined) delete process.env.TZ
  else process.env.TZ = previousTz
}
