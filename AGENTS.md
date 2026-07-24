# Overview

Follow these guidelines when generating or modifying frontend code for this project.

## Directory Structure

1. Routes are stored in `app`.
2. Shared UI components are stored in `components`.
3. Custom hooks are stored in `hooks`.
4. Shared utilities are stored in `lib`.
5. `lib/constants` — store application-wide constants (strings, keys, feature flags).
6. `lib/utils` — pure utility functions and helpers (no side effects).
7. `lib/api` — API clients, request builders, and network utilities.
8. `lib/index.ts` — optional barrel file for re-exports of shared utilities.
9. Static assets are stored in `public`.
10. Global styles and SCSS modules are stored in `styles`.

## Naming Conventions

1. Use `PascalCase` for component, interface, type, and enum names.
2. Use `camelCase` for variables, functions, hooks, and props.
3. Use `kebab-case` for **all file and folder names**.
4. Use `CONSTANT_CASE` for constants and enum keys.

## Import Patterns

1. Use alias imports (`@/*`) for all imports except files in the same directory or a child (sub) directory.
2. Group imports into **exactly three blocks**.
3. Import order must be:
   1. Built-in packages and third-party libraries.
   2. Components.
   3. Everything else (hooks, lib, services, types, constants, styles, etc.).
4. Do not add section comments between import groups..

## Component Guidelines

1. Prefer functional components.
2. Keep components focused on a single responsibility.
3. Extract reusable UI into shared components.
4. Prefer composition over prop drilling.
5. Do not create helper functions unless it is the last reasonable option and Do not create helper functions for one-time use.

## Component Creation Thresholds

1. Create a new component when a single file grows beyond ~500 lines (exclude imports, styles, and simple type declarations).
2. Split a component when it has more than two distinct responsibilities (e.g., presentation + data-fetching + complex state logic).
3. Consider splitting when the render contains more than three major JSX blocks or deeply nested conditional logic.
4. Aim for individual components around 100–200 lines for readability and testability; prefer smaller focused pieces.
5. When splitting, group related subcomponents under a feature folder (e.g., `components/<feature>`).

## TypeScript Guidelines

1. Avoid using `any`.
2. Use interfaces for component props.
3. Reuse existing types whenever possible.
4. Prefer type inference when it improves readability.

5. Use Tailwind CSS utility classes whenever possible.
6. Do **not** use arbitrary Tailwind values such as `text-[32px]`, `z-[100]`, `grid-cols-[1fr_2fr]`, `bg-[#fff]`, `text-[#1A1A1A]`, `border-[#E5E7EB]`, `rgb(...)`, or `hsl(...)`,etc.

## Code Quality

1.  Write self-explanatory code instead of relying on comments.

## Next.js Guidelines

1. Prefer Server Components by default.
2. Use the Next.js `Link` component for internal navigation.
3. Use the Next.js `Image` component instead of `<img>` unless there is a specific reason not to, and add that `alt` tag is always required for images.
