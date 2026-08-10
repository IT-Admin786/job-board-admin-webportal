# Overview

Follow these guidelines when generating or modifying code for this project.

## Directory Structure

1. Routes are stored in `app`.
2. All components are stored in `components`.
3. Shadcn UI components are stored in `components/ui`, highly customized common components are stored in `components/common`.
4. Custom hooks are stored in `hooks`.
5. Shared utilities are stored in `lib`.
6. `lib/constants` — store application-wide constants (strings, keys, feature flags).
7. `lib/utils` — pure utility functions and helpers (no side effects).
8. `lib/api` — API clients, request builders, and network utilities.
9. Store common constants, utils, api in `common/<name>.ts` file inside the respective directory.
10. Store feature-specific constants in `<feature>/<name>.ts` file inside the respective directory.
11. Static assets are stored in `public`.
12. Global styles and SCSS modules are stored in `styles`.
13. Make sure to include index files on the first level of the `components`, `hooks`, `schemas`, `lib` directories for e.g. `@/lib/first-level/index.ts`.
14. Make sure to use the sidebar structure for the sub folder structures.

## Naming Conventions

1. Use `PascalCase` for component, interface, type, and enum names.
2. Use `camelCase` for variables, functions, hooks, and props.
3. Use `kebab-case` for **all file and folder names**.
4. Use `CONSTANT_CASE` for constants and enum keys.

## Import Patterns

1. Use only alias imports (`@/*`) for internal dependencies.
2. Do not add section comments between import groups..

## Common Guidelines

1. Do **not** use `any`.
2. Use interfaces for component props.
3. Reuse existing types whenever possible.
4. Prefer type inference when it improves readability.
5. Use Tailwind CSS utility classes whenever possible.
6. Do **not** use arbitrary Tailwind values such as `text-[32px]`, `z-[100]`, `grid-cols-[1fr_2fr]`, `bg-[#fff]`, `text-[#1A1A1A]`, `border-[#E5E7EB]`, `rgb(...)`, or `hsl(...)`,etc.
7. Write self-explanatory code instead of relying on comments.
8. Whenever creating a new route make sure to include it inside PATHS constants in file: `lib/constants/common.ts` and app-sidebar react component (`components/layout/app-sidebar.tsx`).
