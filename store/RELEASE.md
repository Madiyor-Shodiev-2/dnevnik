# Chiqarish bo'yicha qo'llanma (App Store + Google Play)

Bu faylda o'yinni do'konlarga chiqarish uchun kerakli hamma narsa bor. Do'kon matnlari: [LISTINGS.md](LISTINGS.md). Maxfiylik siyosati: [docs/privacy.html](../docs/privacy.html).

## 0. Bir martalik tayyorgarlik

1. `docs/index.html` va `docs/privacy.html` ichidagi `CONTACT_EMAIL` ni o'yin uchun ochilgan pochta manziliga almashtiring (shaxsiy pochtani emas, alohida manzil tavsiya qilinadi).
2. Maxfiylik sahifasini ochiq havolaga joylang. Variantlar:
   - **GitHub Pages**: repo → Settings → Pages → Branch `main`, folder `/docs`. Havola: `https://madiyor-shodiev-2.github.io/dnevnik/privacy.html`. Diqqat: shaxsiy (private) repo uchun Pages pullik GitHub tarifini talab qiladi. Repo'ni yopiq qilsangiz, faqat `docs/` uchun alohida ochiq repo oching.
   - Yoki istalgan bepul hosting (Netlify, Cloudflare Pages) — `docs/` papkasini yuklash kifoya.
3. Havola o'zgarsa, `store.config.json` dagi `privacyPolicyUrl`/`supportUrl` ni yangilang.
4. Expo akkaunti oching (bepul) va kompyuterda: `npm i -g eas-cli`, `eas login`, so'ng repo ichida `eas init`.

## 1. App Store (iPhone)

1. Apple Developer Program — yiliga $99 (developer.apple.com/programs).
2. App Store Connect → Apps → **+ New App**: platforma iOS, Bundle ID `com.dnevnik.diary`, asosiy til English (U.S.), SKU `dnevnik`.
3. Yaratilgan ilovaning **Apple ID** raqamini `eas.json` → `submit.production.ios.ascAppId` ga yozing.
4. Narx: **Pricing and Availability** → $4.99.
5. Matnlar: `eas metadata:push` buyrug'i `store.config.json` dagi 8 ta lokal (en-US, ru, es-MX, es-ES, pt-BR, de-DE, tr, fr-FR) nom, tavsif, kalit so'zlarni o'zi yuklaydi. O'zbek tili App Store'ning metadata tillari ro'yxatida yo'q, shuning uchun o'zbek foydalanuvchilar inglizcha yoki ruscha sahifani ko'radi (o'yinning o'zi o'zbekcha ishlaydi).
6. Skrinshotlar: `store/screenshots/<til>/` — 6.9" iPhone o'lchami (1290×2796). Har bir til uchun 3–5 ta yuklang.
7. **App Privacy** → "Data Not Collected" (o'yin hech narsa yig'maydi).
8. **Age Rating** — Apple 2025-yilda reytinglarni o'zgartirdi: endi 4+, 9+, 13+, 16+, 18+ (eski 17+ yo'q). Savollarga javoblar:
   - Alcohol, Tobacco, or Drug Use or References → **Frequent**
   - Mature or Suggestive Themes → **Frequent**
   - Sexual Content or Nudity → **Infrequent/Mild** (faqat ishora, ochiq sahna yo'q)
   - Realistic Violence → **Infrequent/Mild** (faqat matnda)
   - Guns or Other Weapons → **Infrequent**
   - Horror/Fear Themes → **Infrequent**
   - Simulated Gambling → **Infrequent** (lotereya bileti, kripto)
   - Profanity, Medical/Wellness, Loot boxes, Contests → **None**
   - Unrestricted Web Access, User-Generated Content, Messaging/Chat, Advertising → **No**
   - Kutilayotgan natija: **16+** (Apple 18+ ham berishi mumkin — ikkalasi ham bizga mos).
9. Qurish va yuborish: `eas build -p ios --profile production`, so'ng `eas submit -p ios --latest`. Keyin App Store Connect'da "Submit for Review".

## 2. Google Play (Android)

1. Google Play Console akkaunti — bir martalik $25 (play.google.com/console). Shaxsni tasdiqlash bir necha kun olishi mumkin.
2. **Muhim:** 2023-yil noyabridan keyin ochilgan *shaxsiy* akkauntlar uchun ilovani hammaga chiqarishdan oldin **kamida 12 tester 14 kun davomida** yopiq testda (closed testing) o'ynashi shart. Do'stlar/oila Gmail manzillarini to'plang. Tashkilot (kompaniya) akkauntida bu talab yo'q.
3. **Create app**: nom "Diary: A Life in Choices", Game, Paid ($4.99), paket `com.dnevnik.diary`.
4. Matnlar: `store/google-play/<locale>/` papkalaridagi `title.txt`, `short_description.txt`, `full_description.txt` (7 til: en-US, ru-RU, es-419, pt-BR, de-DE, tr-TR, fr-FR). Ularni Play Console'ga nusxalang yoki fastlane `supply` bilan yuklang.
5. **Data safety** → "No data collected, no data shared".
6. **Content rating** (IARC anketasi): kategoriya Game; zo'ravonlik — matnli, real odamlarga qarshi, qonsiz; giyohvand moddalar va alkogol — tilga olinadi va ishlatiladi; jinsiy mavzu — faqat ishora; qimor — haqiqiy pul bilan emas (simulyatsiya); foydalanuvchilar o'zaro muloqoti — yo'q. Kutilayotgan natija: PEGI 16 / ESRB Mature 17+ atrofida.
7. **Target audience**: 18+ (yoki 16–17 va 18+). Bolalar uchun emas.
8. Qurish va yuborish: `eas build -p android --profile production` (AAB fayl), birinchi marta AAB ni Play Console'ga qo'lda yuklang. Keyingi safar `eas submit -p android --latest` ishlaydi (buning uchun Play Console'da service account kaliti yaratib, `google-play-service-account.json` nomi bilan repo ildiziga qo'ying — u .gitignore'da, GitHub'ga chiqmaydi).

## 3. Test uchun tez build

- Android APK (telefonga to'g'ridan-to'g'ri o'rnatish): `eas build -p android --profile preview`.
- iPhone: `eas build -p ios --profile preview` (qurilmani `eas device:create` bilan ro'yxatdan o'tkazish kerak) yoki TestFlight.

## 4. Skrinshotlarni qayta yaratish

```
npx tsx scripts/screenshot-seeds.ts /tmp/seeds.json   # har til uchun saqlangan o'yin
npx tsx scripts/dump-ui.ts                            # /tmp/ui.json — tugma matnlari
EXPO_OFFLINE=1 npx expo export -p web --output-dir /tmp/webdist
(cd /tmp/webdist && python3 -m http.server 8081 &)
node scripts/store-screenshots.js /tmp/shots          # 1290×2796, 5 ta ekran × 8 til
```
