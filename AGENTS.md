# Copilot instructions

## Project purpose

- This is an operations monitoring dashboard for general-purpose government and tax operations scenarios.
- The dashboard is intended to visualize commonly used operational metrics for servers, disks, and related infrastructure.
- Support both light and dark themes. The initial theme should follow the operating system preference, with a user-accessible way to switch themes.
- Do not build dashboard features unless explicitly requested.

## Project and tooling

- This is a Vue 3 + TypeScript application built with Vite.
- Element Plus is the current component library. Prefer its components when suitable before building custom equivalents.
- Use Apache ECharts through `vue-echarts` for charts; register and load only the chart features the application needs.
- Use VueUse's `useDark` as the shared source of truth for the application theme. The default should follow the system preference, while user-selected themes should persist.
- Use `npm` for dependency and script operations. `package-lock.json` is the package-manager lockfile.
- The `@` alias resolves to `src/`; it is configured in `vite.config.ts`.

## Build, lint, and formatting

```bash
npm run dev
npm run lint
npm run format
npm run format:check
npm run build
npm run preview
```

- ESLint is used for linting Vue and TypeScript files.
- Prettier is used for formatting. Semicolons are not required.
- `npm run build` runs `vue-tsc -b` and then `vite build`.
- There is currently no test script. Do not report a test command as available.

## Code organization and conventions

- The Vue application is mounted from `src/main.ts`; the root view is `src/App.vue`.
- Keep reusable components under `src/components/` and organize future feature-specific code under `src/features/<feature-name>/` using kebab-case directory names.
- Develop the UI compositionally from focused, reusable Vue components instead of building large monolithic views.
- Follow the Single Responsibility Principle: each component should have one clear responsibility and keep its presentation and behavior cohesive.
- Avoid letting source files grow excessively long; split code into focused components, composables, or utilities when doing so improves clarity and maintainability.
- Use PascalCase for Vue component filenames and component symbols, camelCase for composables with the `use` prefix, and kebab-case for utilities and type-definition files.
- Use Vue single-file components with `<script setup lang="ts">` for component code.
- Keep feature-specific data, styles, and tests alongside their feature unless they are genuinely shared.
- Place shared composables in `src/composables/`, shared types in `src/types/`, and shared utilities in `src/utils/`.

## UI and responsive behavior

- Design for an operational overview: make infrastructure health, availability, alerts, and resource utilization easy to scan.
- Use clear information hierarchy, readable metric labels and units, and restrained visual emphasis suitable for government and tax operations contexts.
- Keep layouts usable across large dashboard displays and smaller screens.
- Implement theme preference so the system setting is the default, while allowing the user to switch themes.
- Keep CSS, Element Plus, and ECharts synchronized with the same resolved theme state; derive chart option colors from that state and update charts when it changes.
- Preserve accessible contrast and controls in both themes.

## TypeScript and validation

- Preserve the existing strict TypeScript build checks, including unused local and parameter checks.
- Prefer explicit types and safe handling of optional or external data.
- Run the relevant lint, format check, or build after changing code or configuration.
