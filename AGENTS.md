# Trodo Favorites

Chrome extension (Manifest V3) that saves products from Trodo stores to a favorites list. No backend, all data stays in `chrome.storage.local`.

The extension is unofficial and not affiliated with Trodo. It keeps the name, icon and logo of the published versions; the README, privacy policy and store listing say that the extension is independent, keep these notes.

## Product overview

- The popup shows the favorites list and, on a Trodo product page, an **Add to Favorites** button, labeled **Update in Favorites** when the product is already saved. Saving again refreshes the product and moves it to the top.
- The footer links to `pages/privacy-policy.html`, `pages/how-it-works.html` and the author's LinkedIn, as in Cart Keeper.
- Each item shows the image, name, save date and price. The Trodo product ID and the old price are stored but not shown.
- Works on every Trodo store: trodo.com, trodo.ae, trodo.cz, trodo.de, trodo.dk, trodo.ee, trodo.es, trodo.fi, trodo.fr, trodo.it, trodo.lt, trodo.lv, trodo.nl, trodo.pl, trodo.pt, trodo.se and eurodel.no. The domain list lives only in `public/manifest.json`, in `matches` and `host_permissions`, which must stay equal; all stores share the same page markup, so the parser has no domain checks. Adding a domain changes the permissions: Chrome asks users to approve it on update and the store reviews it again.
- Privacy promise (`privacy-policy.md` and `pages/privacy-policy.html`, keep them in sync): nothing leaves the browser, no third-party services. Do not add network requests, remote fonts or analytics without updating the policy and the store listing.
- Links opened from the popup get `utm_source=favorites_extension`. Earlier versions used this value, keep it unchanged.

## Code map

```
src/
  main.tsx, app.tsx, index.css     popup entry, popup screen, Tailwind theme
  components/                      popup UI; favorites-list/ keeps its private parts in components/
  content/content-script.ts        answers GET_PRODUCT from the popup, runs on Trodo store domains only
  content/parse-product.ts         reads the product from the Trodo page markup
  content/price.ts                 price and currency parsing
  utils/types.ts                   Product, FavoriteProduct, message types
  utils/constants.ts               shared URLs
  utils/validation.ts              parsing of stored data
  utils/storage/favorites.ts       the only module that talks to chrome.storage
  utils/helpers/                   pure logic: favorite IDs, URLs, formatting
  utils/hooks/                     hooks shared by several components
  utils/active-tab.ts              asks the active tab's content script for its product
pages/                             static pages (how it works, privacy policy), built by Vite with src/pages.css
public/                            manifest, icons, logo, store screenshot (copied to dist as is)
```

### Build entries

`vite.config.ts` builds `popup` (`index.html`), the two static pages and `content.js`, which `public/manifest.json` references by name. `content.js` runs as a classic script, so it must not share runtime code with the popup: Rollup would move it into a chunk and `content.js` would start with an `import`. Code under `src/content` imports only types from `@/`; ESLint enforces this. After a build, `dist/content.js` must not contain `import`.

### Messages

Popup → content: `GET_PRODUCT` → `{ product }` (`null` outside product pages).

## State and persistence

- Favorites live under the storage key `favorites`.
- A favorite's `id` is the Trodo product ID, or the normalized product URL when the page shows no ID (`getFavoriteId`). Version 1.0.1 stored the product ID as `id` and could store an empty one; `parseFavoriteProduct` fills it on read.
- `savedAt` is set on every save. Version 1.0.1 did not store it, such items show no date until they are saved again.
- Every read goes through `parseFavoriteProducts`: broken items are dropped, missing optional fields get defaults.
- Writes go through one queue in `favorites.ts`; each change reads the current list inside the queue.
- The popup keeps its state in `App` with `useState`; there is no store library.

## Code style

The owner's `ts-react-code-style` skill applies, adapted to a web extension with Tailwind:

- kebab-case file names, named exports, `const` arrow functions, `type` instead of `interface`.
- Imports: React, third-party, `@/` aliases, relative. Prettier sorts them.
- Components: props type `<Component>Props` right above the component; prop order data, booleans, callbacks; handlers `handle<Action>`, callback props `on<Action>`; `condition ? <X /> : null`, never `&&`; keys with a prefix (`` `favorite-${item.id}` ``).
- Buttons with async handlers use `useSinglePress`, so a double click does not run the action twice.
- Colors: only the theme tokens from `index.css` (`text`, `text-secondary`, `divider`, `accent`, `accent-hover`, `badge`), no Tailwind palette colors and no hex values in components.
- Every `if` has braces and blank lines around it (ESLint `curly`, `padding-line-between-statements`).
- `catch (error)` always; awaited actions log `console.error('Failed to <action>', error)`.
- Comments explain why, not what. No commented-out code.
- Prettier: 4 spaces, single quotes, no semicolons, trailing commas, 120 columns. `public/` is not formatted by Prettier.

## Design system

The popup keeps its published layout (logo header with a count badge, a full-width save button, the list, a footer). Colors and type follow trodo.com, so the extension looks like part of the store; tokens live in `src/index.css` (popup) and `src/pages.css` (static pages):

- Font Inter. Main text `text` (#212b36) at 14/20, set on `body`. Secondary text `text-secondary` (#637381). Dividers `divider` (#e6e9ec).
- Accent `accent` (#0063b4), hover and pressed `accent-hover` (#004f90), the colors of the Trodo primary button and links. Links are weight 500 without underline. Count badge `badge` (#de3618).
- Save button as `.-trodo-btn` on trodo.com: 40 px high, 6 px radius (`rounded-md`), white text at weight 500.
- Sizes in the header and the list items stay as in the published version: header 20 px vertical padding, "Favorites" 14/20 weight 600 with a 20 px badge at 12 px; items with a 60 px image, 20 px padding and gap, name 14/20 weight 500, save date 12/16, price 14/20, Remove 14/20 weight 500. Only their colors follow trodo.com.
- Spacing on a 4 px grid: 20 px side padding (`px-5`), 16 px around the save button, 12 px in the footer. The list scrolls inside `max-h-100`, because Chrome limits a popup to 600 px.
- Static pages use `src/pages.css` only: body 14/20, lead 16/24 (`.lead`), meta 13/20 (`.meta`), h1 34/42 with -0.7 px tracking, section headings 18/24 with a divider above, 680 px reading width.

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
