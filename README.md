# Wallet App

A demo wallet web app built with **React 19**, **TypeScript**, and **Vite 6**: a latest-transactions list in an iOS Wallet–style UI (light theme, grouped list, optional cashback pill) and a transaction detail screen. Data is static JSON; routing uses **react-router-dom**.

## Requirements

- Node.js with npm

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Development server: [http://127.0.0.1:5173](http://127.0.0.1:5173) |
| `npm run build` | Production build (`tsc` + Vite) to `dist/` |
| `npm run preview` | Serve production build: [http://127.0.0.1:4173](http://127.0.0.1:4173) |
| `npm run lint` | ESLint |
| `npm run screenshots` | Playwright screenshots of list and detail (see below) |

## Screenshots (Playwright)

The [`scripts/take-screenshots.mjs`](scripts/take-screenshots.mjs) script expects a running preview. In one terminal:

```bash
npm run preview
```

In another:

```bash
npm run screenshots
```

The default base URL is `http://127.0.0.1:4173`. To use a different URL:

**cmd.exe**

```bat
set SCREENSHOT_BASE_URL=http://127.0.0.1:5173
npm run screenshots
```

**PowerShell**

```powershell
$env:SCREENSHOT_BASE_URL="http://127.0.0.1:5173"
npm run screenshots
```

Output files are written to `screenshots/`.

## Data model

Transactions live in [`src/data/transactions.json`](src/data/transactions.json). Types are defined in [`src/types.ts`](src/types.ts). Optional **`cashbackPercent`** (number) controls the cashback label on list rows.

## Stack

- Vite, `@vitejs/plugin-react`
- ESLint + `typescript-eslint`
- Font Awesome (icons)
- Playwright (dev-only screenshot script)

## License

Private project (`"private": true` in `package.json`).
