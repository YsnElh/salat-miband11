# صلاتي · Salat Band

Offline prayer times app for the **Xiaomi Smart Band 11**, in Arabic, made for Morocco (Salé and Casablanca).

تطبيق أوقات الصلاة بالعربية لسوار شاومي Smart Band 11، يعمل بدون إنترنت.

<p align="center">
  <img src="screenshots/band.jpg" alt="صلاتي على سوار Smart Band 11" width="280">
</p>

<div dir="rtl">

## نبذة بالعربية

**صلاتي** تطبيق لأوقات الصلاة لسوار شاومي Smart Band 11، بواجهة عربية ويعمل بدون إنترنت، مخصص لمدينتي سلا والدار البيضاء.

- أوقات الفجر والشروق والظهر والعصر والمغرب والعشاء
- عدّ تنازلي للصلاة القادمة، وللشروق باللون الأصفر
- الوقت المنقضي خلال 30 دقيقة بعد كل صلاة
- عرض الساعة الحالية
- تغيير المدينة بالضغط على اسمها، مع حفظ اختيارك
- بدون تنبيهات أو اهتزاز

الأوقات محسوبة فلكيًا وليست جدولًا رسميًا، لذا يُنصح بمقارنتها مع المسجد القريب منك.

</div>

## Features

- Fajr, Sunrise, Dhuhr, Asr, Maghrib and Isha
- Countdown to the next prayer and to sunrise (sunrise in yellow)
- Time passed for 30 minutes after each prayer time
- Current time on the home screen
- Tap the city name to switch; your choice is remembered
- Works offline for any date, with no reminders or vibration

## Build

You need Node.js and a computer. Xiaomi’s AIoT-IDE is optional, for the emulator.

```bash
npm install
npm test
npm run build
```

The `.rpk` file is created in `dist/`.

## Install

1. Copy the `.rpk` to your phone.
2. Install `AstroBox` and connect your band.
3. Open Quick Apps, tap **+** and choose the `.rpk`.

AstroBox is an unofficial community tool, so use it at your own risk. It needs your band’s AuthKey: never share it or commit it, or your app logs.

## Add a city

Add one entry in `src/common/config.js`, following the existing ones: name, latitude, longitude, calculation method and minute adjustments. Then rebuild.

## Calculation

Times are calculated from the sun’s position (Fajr 19°, Isha 17°, Shafi’i Asr), plus per-city minute adjustments, and shown in the band’s time zone. They are not an official timetable, so compare them with your local mosque.

## Notes

- The Vela emulator has no Arabic font and runs on UTC+8, so Arabic shows as boxes and times are shifted there.
- This project is not affiliated with Xiaomi.
