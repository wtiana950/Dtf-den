# DTF Den · The Printhouze

A private, test-only first version of a direct-to-film transfer storefront. Inspired by The Printhouze's real cyan, magenta, yellow, black logo and website at https://printhouze.com.

## Run

Use Node 24 (`nvm use`) and run `npm install`, then `npm run dev`. Run `npm run build` for a production bundle and `npm start` to serve it on port 4173. `npm test` checks pricing and cart validation. No secrets or services are required. There are no pre-commit hooks.

## What works

- Responsive home, searchable/category-filtered original sample design catalog, and design configuration.
- Local PNG/JPEG/WebP uploads with image validation, dimensions and effective DPI guidance.
- Transfer-size and quantity selection, persistent cart, and a clearly labeled simulated checkout and receipt.
- Artwork and cart saved in this browser using IndexedDB; no artwork or order is sent to the business. Clear preview data from the cart.

## Preview boundaries

**No real payment, order submission, shipping, fulfillment, customer accounts, or public launch is connected.** Prices, catalog designs, and print guidelines are illustrative and must be confirmed by The Printhouze. The original sample catalog is not The Printhouze's licensed production catalog. Simulated orders stay in browser memory; downloading a receipt makes a local copy. Browser storage is not a backup and may be cleared by the browser. Uploads are limited to 20 MB per image. SVG/PDF are not accepted in this version.

Before a customer launch, get approval for pricing, fulfillment policies, catalog rights, secure server-side artwork storage, order management, authentication, and a real payment integration. Do not publish or connect payments without the owner's explicit approval.
