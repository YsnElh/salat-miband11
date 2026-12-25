const PRAYER_NAMES = ['الفجر', 'الشروق', 'الظهر', 'العصر', 'المغرب', 'العشاء']

// Dhuhr is displayed as Friday prayer only for a Friday prayer date.
export function prayerName(index, weekday) {
  if (index === 2 && weekday === 5) return 'الجمعة'
  return PRAYER_NAMES[index]
}
