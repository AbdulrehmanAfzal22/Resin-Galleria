# Resin Galleria by Nazish

A Next.js storefront using the App Router. The site exports to static files.

## Run locally

Use Node.js 20.9 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Build for hosting

```sh
npm run build
```

Serve the generated `out/` directory from the root of a static host or local HTTP server. Product assets are in `public/assets`. The storefront uses Instagram links for custom orders.
