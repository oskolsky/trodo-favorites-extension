# Trodo Favorites

Chrome extension (Manifest V3) that saves products from www.trodo.com to a favorites list. No backend, all data stays in `chrome.storage.local`.

The extension is unofficial and not affiliated with Trodo. It keeps the name, icon and logo of the published versions; the README, privacy policy and store listing say that the extension is independent, keep these notes.

## Product overview

- The popup shows the favorites list and, on a Trodo product page, an **Add to Favorites** button. Adding a saved product again refreshes it and moves it to the top.
- Each item shows the image, name, Trodo product ID and price. The old price is stored but not shown.
- Works only on `https://www.trodo.com/*` (manifest `matches` and `host_permissions`). Adding other Trodo domains changes the permissions and needs a new store review.
- Privacy promise (`privacy-policy.md`): nothing leaves the browser, no third-party services. Do not add network requests, remote fonts or analytics without updating the policy and the store listing.
- Links opened from the popup get `utm_source=favorites_extension`. Earlier versions used this value, keep it unchanged.

## Code map

```
src/
  main.tsx, app.tsx, index.css     popup entry, popup screen, Tailwind theme
  components/                      popup UI; favorites-list/ keeps its private parts in components/
  content/content-script.ts        answers GET_PRODUCT from the popup
  content/parse-product.ts         reads the product from the Trodo page markup
  content/price.ts                 price and currency parsing
  utils/types.ts                   Product, FavoriteProduct, message types
  utils/constants.ts               shared URLs
  utils/validation.ts              parsing of stored data
  utils/storage/favorites.ts       the only module that talks to chrome.storage
  utils/helpers/                   pure logic: favorite IDs, URLs, formatting
  utils/hooks/                     hooks shared by several components
  utils/active-tab.ts              asks the active tab's content script for its product
public/                            manifest, icons, logo, store screenshot (copied to dist as is)
```

### Build entries

`vite.config.ts` builds `popup` (`index.html`) and `content.js`, which `public/manifest.json` references by name. `content.js` runs as a classic script, so it must not share runtime code with the popup: Rollup would move it into a chunk and `content.js` would start with an `import`. Code under `src/content` imports only types from `@/`; ESLint enforces this. After a build, `dist/content.js` must not contain `import`.

### Messages

Popup → content: `GET_PRODUCT` → `{ product }` (`null` outside product pages).

## State and persistence

- Favorites live under the storage key `favorites`.
- A favorite's `id` is the Trodo product ID, or the normalized product URL when the page shows no ID (`getFavoriteId`). Version 1.0.1 stored the product ID as `id` and could store an empty one; `parseFavoriteProduct` fills it on read.
- Every read goes through `parseFavoriteProducts`: broken items are dropped, missing optional fields get defaults.
- Writes go through one queue in `favorites.ts`; each change reads the current list inside the queue.
- The popup keeps its state in `App` with `useState`; there is no store library.

## Code style

The owner's `ts-react-code-style` skill applies, adapted to a web extension with Tailwind:

- kebab-case file names, named exports, `const` arrow functions, `type` instead of `interface`.
- Imports: React, third-party, `@/` aliases, relative. Prettier sorts them.
- Components: props type `<Component>Props` right above the component; prop order data, booleans, callbacks; handlers `handle<Action>`, callback props `on<Action>`; `condition ? <X /> : null`, never `&&`; keys with a prefix (`` `favorite-${item.id}` ``).
- Buttons with async handlers use `useSinglePress`, so a double click does not run the action twice.
- Colors: Tailwind theme tokens from `index.css` (`accent`, `accent-hover`, `badge`) and Tailwind grays, no hex values in components.
- Every `if` has braces and blank lines around it (ESLint `curly`, `padding-line-between-statements`).
- `catch (error)` always; awaited actions log `console.error('Failed to <action>', error)`.
- Comments explain why, not what. No commented-out code.
- Prettier: 4 spaces, single quotes, no semicolons, trailing commas, 120 columns. `public/` is not formatted by Prettier.

## Tests

Vitest, `<file>.test.ts` next to the code. Covered: price and currency parsing, URL normalization and tracking, favorite IDs, stored data validation, storage queue and races. Add a test for any new parsing rule or storage behavior, and pin exact URL formats.

## Collaboration preferences

- Reply in Russian; code, comments and docs stay in English.
- Do not commit or push unless asked.
- Keep changes focused; do not reformat unrelated files.
- Package updates: read the changelog of every major update. TypeScript stays on 6.x until `typescript-eslint` supports 7.

## Cleanup checklist

- Every dependency is used; nothing imported is undeclared.
- No unused files, exports, props, styles or assets.
- Naming, handlers, prop order, keys, ternaries and braces follow the rules above.
- `dist/content.js` has no `import` after `npm run build`.
- README and privacy policy match the code.
- Potential bugs: races between async calls, double clicks, unnormalized stored data, Trodo markup changes.

## Common commands

```bash
npm install
npm run build        # dist/ for "Load unpacked"
npm run typecheck
npm run lint
npm run format:check
npm test
```
