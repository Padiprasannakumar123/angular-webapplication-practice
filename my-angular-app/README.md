# My Angular App - SPA Best Practices Starter

This repository is a learning-first Angular Single Page Application (SPA) starter with a scalable folder structure and step-by-step guidance.

## Angular Version and Tooling

- Angular CLI: `21.2.5`
- Angular Framework packages: `21.2.x`
- TypeScript: `~5.9.2`
- RxJS: `~7.8.0`
- Tailwind CSS: `4.1.x`
- Test runner: Vitest (via Angular test builder)

## Why This Structure

The goal is to keep the project simple now, but ready to grow as features are added.

- Feature-first organization for scalability
- Clear separation between app-wide logic and reusable UI pieces
- Shared patterns that support maintainable routing and testing
- Designed for standalone Angular components

## Recommended SPA Folder Structure

```text
my-angular-app/
  src/
    app/
      app.component.ts
      app.component.html
      app.component.css
      app.config.ts
      app.routes.ts
      core/                    # Singleton, app-wide services
        guards/
        interceptors/
        services/
      features/                # Business features (lazy loaded where possible)
        # auth/
        # dashboard/
        # profile/
      shared/                  # Reusable blocks used by multiple features
        components/
        directives/
        pipes/
        models/
        utils/
      layouts/                 # Shell layouts (main, auth, admin)
      state/                   # App or feature state management
    styles.css                 # Global styles + Tailwind import
    main.ts                    # App bootstrap entry
```

## Folder Naming Best Practices

- Use lowercase and kebab-case for folders and files (`user-profile`, `auth-login`)
- Keep feature names business-oriented (`orders`, `customers`) instead of technical names
- Use suffixes for clarity (`*.service.ts`, `*.guard.ts`, `*.interceptor.ts`)
- Keep shared primitives in `shared`, but keep business logic in `features`

## Angular App Flow (Step by Step)

1. `main.ts` bootstraps the root standalone component.
2. `app.config.ts` provides global providers (router, interceptors, error handlers).
3. `app.routes.ts` defines route tree and lazy loading boundaries.
4. Router renders feature components inside the root shell (`app.component.html`).
5. Feature components call services (`core/services` or local feature services).
6. Services fetch/transform data and expose reactive streams (RxJS/signals).
7. UI updates automatically based on state changes.

## Current App Architecture Notes

- Project uses standalone Angular setup (no `AppModule`), which is the current modern Angular direction.
- `app.routes.ts` is ready for feature route expansion.
- Tailwind is already enabled through `src/styles.css`.

## How to Add a New Feature (Tutor Workflow)

Example: Add a `products` feature.

1. Create `src/app/features/products/`.
2. Create routes in `products.routes.ts`.
3. Add container/page component and smaller UI components.
4. Add feature-specific service if needed.
5. Lazy load from `app.routes.ts`.
6. Add unit tests for component/service behavior.

Use Angular CLI where possible:

```bash
ng generate component features/products/pages/products-list
ng generate service features/products/data-access/products
```

## Commands

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm start
```

Build production bundle:

```bash
npm run build
```

Run tests:

```bash
npm test
```

## Angular 21 Highlights (Useful for this project)

- Standalone APIs are the default path for app architecture
- Improved performance and DX in modern build pipeline
- Better reactivity ergonomics with signals (adopt gradually per feature)
- Strong routing capabilities with lazy loading and route-level providers
- Solid SSR/prerender support when needed

## First Commit Checklist

- [x] Angular project initialized
- [x] SPA-friendly folder structure created under `src/app`
- [x] README updated with architecture and learning flow
- [ ] Add first real feature under `src/app/features`
- [ ] Push to remote repository

## Learning Note

You asked for tutor-style guidance. This README is your baseline reference. In the next step, we can create your first real feature (with routing + service + UI) using the same structure so you learn by building.
