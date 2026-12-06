# Trodo Favorites

A Chrome extension that saves products from [Trodo](https://www.trodo.com) stores to a favorites list. It works on every Trodo domain: trodo.com, trodo.ae, trodo.cz, trodo.de, trodo.dk, trodo.ee, trodo.es, trodo.fi, trodo.fr, trodo.it, trodo.lt, trodo.lv, trodo.nl, trodo.pl, trodo.pt, trodo.se and eurodel.no.

This is an independent extension. It is not made, endorsed or supported by Trodo.

[![Main Screenshot](./public/screenshots/main.png)](./public/screenshots/main.png)

## Features

- Saves products from product pages of every Trodo store in one click
- Shows the image, price and save date of each saved product
- Updates a product that is already saved instead of adding a duplicate
- Keeps everything in the browser (`chrome.storage.local`), there is no backend

## Development

### Setup

```bash
git clone https://github.com/oskolsky/trodo-favorites-extension.git
cd trodo-favorites-extension
npm install
npm run build
```

Then load the extension in Chrome:

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked** and select the `dist` folder.

After a rebuild, press the reload button on the extension card and reload open Trodo tabs, because pages keep the old content script until they are reloaded.

### Usage

1. Open a product page on any Trodo store.
2. Click the extension icon.
3. Press **Add to Favorites**, or **Update in Favorites** if the product is already saved.
4. Open or remove saved products from the list.

### Scripts

| Command             | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Popup on the Vite dev server, without extension APIs |
| `npm run build`     | Production build into `dist`                         |
| `npm run typecheck` | TypeScript check                                     |
| `npm run lint`      | ESLint                                               |
| `npm run format`    | Prettier                                             |
| `npm test`          | Vitest                                               |

### Tech stack

React, TypeScript, Vite, Tailwind CSS, Vitest, Chrome Extension Manifest V3.

Project structure and code rules are described in [AGENTS.md](./AGENTS.md).

## Privacy

Trodo Favorites does not collect or send user data. Everything is stored locally in the browser. See the [Privacy Policy](./privacy-policy.md).
