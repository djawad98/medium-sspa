# Project Manhattan

## Problem

A live Angular application needed to adopt Svelte without taking its existing routes offline.

## Why it matters

Migrating by route keeps the existing app available and lets each converted feature ship independently.

## How it works

Single-SPA selects a desktop or mobile layout. Both mount Angular by default and mount Svelte for `/markets` and `/profile`. Import maps resolve the applications, and pnpm and Turborepo coordinate the packages.

```mermaid
flowchart LR
    URL[Requested route] --> Shell[Single-SPA shell]
    Shell -->|Default| Angular[Angular]
    Shell -->|Markets or Profile| Svelte[Svelte desktop or mobile]
```

## Walkthrough

[Watch the public sample routing walkthrough](https://djawadg.ir/work/project-manhattan/#walkthrough) · [Read the migration article](https://medium.com/@ghased/project-manhattan-how-we-migrated-from-angular-to-svelte-gradually-f7ccb772a7f6)

## Run locally

Use Node.js 22 and pnpm 10.28.2.

```sh
pnpm install --frozen-lockfile
pnpm test
pnpm dev
```

Open the URL printed by the `sspa-config` dev server. The local microfrontends use HTTPS. If they fail to mount, check that your browser trusts the local certificates for ports 4200, 5001, and 5002.

The route check verifies each layout's app names against the development import map.

## License

The original sample code is available under the [ISC license](LICENSE). Bundled third-party fonts, icons, logos, and vendor scripts retain their own terms.
