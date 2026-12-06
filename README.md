# Дневник (Diary)

Life-sim choice game: one life from 0 to 100, every year is a diary page. EN / RU / UZ.

## Run

```bash
npm install
npx expo start        # scan the QR code with Expo Go on iPhone
npm test              # engine tests (inventory, endings, 300 simulated lives)
npm run typecheck
```

## Structure

- `src/engine/` — pure TypeScript game logic, no UI: `life.ts` (yearly step, choices, death, prison), `inventory.ts` (slot inventory), `endings.ts` (1200 + special endings), `achievements.ts`, `game.ts` (step + achievements + endings).
- `src/content/` — data: `events/*` (all events in 3 languages), `items.ts`, `careers.ts`, `endingTexts.ts`, `lines.ts`, `names.ts`.
- `src/i18n/` — UI strings in 3 languages.
- `src/ui/` — screens (menu, new life, diary, inventory, ending, book of endings, achievements, language).
- `src/storage/` — saves (AsyncStorage).

## Adding an event

Add an object to one of `src/content/events/*.ts` using `ev`, `c`, `o`, `L3(en, ru, uz, ruFeminine?)`. Run `npm test`: the content test checks every text exists in all three languages, every item exists, and every event has a choice without requirements.

## Release (iOS)

```bash
npx eas-cli@latest build -p ios --profile production
npx eas-cli@latest submit -p ios
```
Needs an Apple Developer Program account. Bundle id: `com.dnevnik.diary` (change before release).
