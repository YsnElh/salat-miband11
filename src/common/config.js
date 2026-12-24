// Ministry of Habous method: Fajr 19°, Isha 17°, Shafi'i Asr.
// Per-city adjustments are minutes: Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha.
export const cities = [
  { name: 'Salé', displayName: 'سلا', lat: 34.0333, lng: -6.8, method: 'morocco', fajrAngle: 19, ishaAngle: 17, ishaMinutes: 0, asrFactor: 1, adjust: [-1, -3, 5, 1, 5, 0] },
  { name: 'Casablanca', displayName: 'الدار البيضاء', lat: 33.5731, lng: -7.5898, method: 'morocco', fajrAngle: 19, ishaAngle: 17, ishaMinutes: 0, asrFactor: 1, adjust: [0, -3, 5, 0, 5, 0] }
]
export const defaultCity = 'Salé'
