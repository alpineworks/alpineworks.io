# alpineworks.io

The website behind the `alpineworks.io` Go module namespace.

It does two jobs:

1. **Vanity imports** — serves the `go-import` / `go-source` meta tags so
   `go get alpineworks.io/<pkg>` resolves to the matching GitHub repo, then
   redirects humans to [pkg.go.dev](https://pkg.go.dev/alpineworks.io).
2. **A landing page** — a deliberately over-the-top, frontier-AI-startup
   parody for what are, in reality, five earnest little MIT-licensed Go
   packages. Pricing tiers for `go get`, a $0 funding round, the works.

## Packages

| Module | What it actually is |
| --- | --- |
| [`ootel`](https://github.com/alpineworks/ootel) | OpenTelemetry setup helpers for Go |
| [`gomediamtx`](https://github.com/alpineworks/gomediamtx) | A Go client for the MediaMTX API |
| [`go-litime-bluetooth`](https://github.com/alpineworks/go-litime-bluetooth) | Reads LiTime LiFePO₄ batteries over BLE |
| [`rfc9457`](https://github.com/alpineworks/rfc9457) | Problem Details for HTTP APIs (RFC 9457) |
| [`wsdot`](https://github.com/alpineworks/wsdot) | A Go client for the Washington State DOT API |

```bash
go get alpineworks.io/ootel
```

## Stack

- [Next.js](https://nextjs.org) (App Router) — statically exported (`output: "export"`)
- [performative-ui](https://www.npmjs.com/package/performative-ui) — the parody
  AI-startup component kit the landing page is built from, rethemed from its
  default violet to a glacier/alpine palette via `--pui-*` token overrides
- [Tailwind CSS](https://tailwindcss.com) for layout
- Type via [next/font](https://nextjs.org/docs/app/building-your-application/optimizing/fonts):
  JetBrains Mono (UI + import paths) and Instrument Serif (editorial lines)
- [Bun](https://bun.sh) as the package manager / runtime

## Layout

```
app/
  page.tsx          # the landing page, composed from performative-ui
  layout.tsx        # fonts + performative-ui/styles.css + globals
  globals.css       # glacier retheme of the --pui-* tokens + page layout
  <pkg>/page.tsx    # one vanity-import page per module (go-import meta tags)
components/
  go-vanity/        # the redirect-to-pkg.go.dev page
lib/fonts.ts        # next/font faces
```

## Develop

```bash
bun install
bun dev            # http://localhost:3000
```

## Build

```bash
bun run build      # static export to ./out
```

## Deploy

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
which builds the static export and publishes it to GitHub Pages.
