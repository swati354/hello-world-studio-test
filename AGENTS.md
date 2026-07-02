# AGENTS.md

## Overview
A minimal "Hello, World!" UiPath Coded Web App. It authenticates the user via UiPath PKCE OAuth and displays a simple greeting card. Intended as a starting-point scaffold or smoke-test for the UiPath Coded Web App platform.

## Tech Stack
- React 18 + TypeScript
- Vite (with `@uipath/coded-apps-dev` plugin)
- Tailwind CSS
- `@uipath/uipath-typescript` SDK (auth only)

## Features
- UiPath PKCE OAuth sign-in gate
- "Hello, World!" greeting card shown after authentication

## Project Structure
```
src/
  App.tsx          — Root component: AuthProvider + SignInGate with greeting UI
  hooks/
    useAuth.tsx    — PKCE OAuth hook (isAuthenticated, login, logout, sdk)
  main.tsx         — Vite entry point
public/            — Static assets
uipath.json        — UiPath org/tenant/client config (injected by platform)
vite.config.ts     — Vite config (base: './', path-browserify alias)
```

## Data & Integrations
- No external data sources or UiPath artifacts beyond OAuth authentication.
- Auth state is managed by `useAuth()` and persisted in `sessionStorage` by the SDK.

## Conventions
- Tailwind utility classes for all styling; no separate CSS files.
- Service classes instantiated with `new Service(sdk)` inside `useMemo`; never dot-chained from `sdk`.
- `getAppBase()` used for any runtime-constructed absolute URLs.

## Changelog

### 2026-07-02 — Initial build
Created a minimal Hello World app with UiPath PKCE OAuth gate and a centered greeting card UI.