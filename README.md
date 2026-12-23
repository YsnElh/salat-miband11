# Salat for Xiaomi Smart Band 11

## Add a city

Open `src/common/config.js` and add one object to the `cities` array. Copy the
existing entry shape and set `name`, `lat`, `lng`, `method`, the calculation
parameters, and `adjust` (six minute offsets in Fajr, Sunrise, Dhuhr, Asr,
Maghrib, Isha order). The first entry is used as a safe fallback; change
`defaultCity` if you want a different initial city. The watch cycles through
all entries when you tap the city name.

Times are calculated offline with the Morocco Ministry method (19° Fajr, 17°
Isha, Shafi'i Asr) for the device's current local date and timezone. Adjust
each city's six offsets to match the timetable used locally.

## Build

Install dependencies with `npm install`, then run `npm run build`. The RPK is
written by AIoT Toolkit under the generated build output directory.
