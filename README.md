# AUTO HISTORY UZ

O‘zbekistondagi avtomobil tarixi, ustaxona buyurtmalari va ekspert ko‘riklarini namoyish qiluvchi MVP.

## Hozirgi arxitektura

- React, TypeScript, Vite va Tailwind CSS bilan qurilgan brauzer ilovasi.
- Navigatsiya URL hash orqali ishlaydi. Refresh va brauzerning Orqaga/Oldinga tugmalari sahifa hamda tanlangan rolni tiklaydi.
- Avtomobillar, qidiruv tarixi, tanlangan avtomobil, ustaxona buyurtmalari, profil, til va ekspert ko‘riklari shu brauzerning `localStorage` xotirasida saqlanadi.
- Buyurtma raqami yil bo‘yicha mahalliy hisoblagichdan olinadi. Web Locks mavjud bo‘lsa, bir origin ichidagi parallel varaqlar uchun hisoblagich navbatga qo‘yiladi. Muqobil rejimda raqamga tasodifiy qo‘shimcha qo‘shiladi.
- VIN tekshiruvi va probeg/kuzov ogohlantirishlari lokal ishlaydi. Kuzov xavflari voqealardagi `bodyConditions` kategoriyalariga bog‘liq.
- Davlat ma’lumotlari adapteri odatda demo rejimda. Rasmiy provider ulanmaguncha `CONNECTED` tanlovi haqiqiy API natijasini bermaydi.
- OCR tayyor namunalarni namoyish qiladi. Login, ro‘yxatdan o‘tish va ayrim boshqaruv panellari ham prototip oqimlaridir.
- Production build’da service worker ilova qobig‘i va statik fayllarni keshlaydi. Birinchi yuklash uchun internet kerak. Brauzer qo‘llab-quvvatlasa, keyingi ochilishlarda keshlangan qobiq offline ishlaydi.

Mahalliy saqlash qurilma va brauzerga bog‘liq. Brauzer ma’lumotlari tozalansa, yozuvlar yo‘qoladi. Bu saqlash bir nechta qurilma o‘rtasida sinxronlanmaydi.

## Ishga tushirish

Node.js 22.12 yoki yangiroq versiyasidan foydalaning.

```sh
npm install
npm run dev
```

Terminaldagi manzilni brauzerda oching. Production build va preview uchun

```sh
npm run build
npm run preview
```

Service worker faqat production build’da, brauzer secure context deb tan olgan muhitda ro‘yxatdan o‘tadi. Mahalliy tekshiruv uchun preview’ni localhost orqali oching.

## Tekshirish

```sh
npm run lint
npm test
```

Testlar VIN normalizatsiyasi va hudud, probegning xronologiyasi, tuzilmali kuzov kategoriyalari, avtomobilni tanlash va buyurtma raqamlari oqimini tekshiradi.

## Rejalashtirilgan / Kelajakdagi bosqich

- Node.js backend va PostgreSQL/Supabase bazasini haqiqiy xizmat sifatida ulash.
- Foydalanuvchi hisoblari, tashkilotlar va serverda boshqariladigan saqlashni joriy etish.
- Davlat tizimlari bilan rasmiy integratsiya uchun tegishli provider va ruxsat etilgan ma’lumot manbalarini ulash.
- Haqiqiy OCR, ekspert ko‘riklarini markaziy saqlash va qurilmalararo sinxronlashni ishlab chiqish.
- Hosting va production monitoringini yo‘lga qo‘yish.

Mavjud `database/migrations` fayli rejalashtirilgan sxema uchun asosdir. MVP uni avtomatik ishga tushirmaydi.
