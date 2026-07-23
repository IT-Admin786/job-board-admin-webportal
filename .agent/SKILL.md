# Overview

Follow these guidelines when generating or modifying frontend code for this project.

## Directory Structure

1. Routes are stored in `app`.
2. Shared UI components are stored in `components`.
3. Custom hooks are stored in `hooks`.
4. Shared utilities are stored in `lib`.
5. Static assets are stored in `public`.
6. Global styles and SCSS modules are stored in `styles`.
7. Create feature folders only when a feature grows large enough to justify separation.

## Naming Conventions

1. Use `PascalCase` for component, interface, type, and enum names.
2. Use `camelCase` for variables, functions, hooks, and props.
3. Use `kebab-case` for **all file and folder names**.
4. Use `CONSTANT_CASE` for constants.
5. Prefix custom hooks with `use`.

## Import Patterns

1. Use alias imports (`@/*`) for all imports except files in the same directory or a child (sub) directory.
2. Use relative imports only for the same directory (`./`) or subdirectories (`./components/button`).
3. Do not use relative parent imports (`../`, `../../`, etc.). Always replace them with alias imports.
4. Group imports into **exactly three blocks**.
5. Import order must be:
   1. Built-in packages and third-party libraries.
   2. Components.
   3. Everything else (hooks, lib, services, types, constants, styles, etc.).
6. Do not add section comments between import groups..

## Component Guidelines

1. Prefer functional components.
2. Keep components focused on a single responsibility.
3. Extract reusable UI into shared components.
4. Prefer composition over prop drilling.
5. Do not create helper functions unless it is the last reasonable option.
6. Do not create helper functions for one-time use.

## TypeScript Guidelines

1. Avoid using `any`.
2. Use interfaces for component props.
3. Reuse existing types whenever possible.
4. Prefer type inference when it improves readability.

5. Use Tailwind CSS utility classes whenever possible.
6. Do **not** use arbitrary Tailwind values such as `text-[32px]`, `z-[100]`, `grid-cols-[1fr_2fr]`, etc.
7. Do **not** hardcode color values such as `bg-[#fff]`, `text-[#1A1A1A]`, `border-[#E5E7EB]`, `rgb(...)`, or `hsl(...)`.
8. Always use the project's predefined color variables from `styles/variables.scss` or `global.css`.
9. If a required color does not exist, add a new shared color variable instead of hardcoding the value.
10. If Tailwind utilities cannot achieve the required styling cleanly, create an SCSS module instead.
11. Avoid inline styles.

## Code Quality

1. Follow existing project patterns before introducing new ones.
2. Avoid duplicate code.
3. Remove unused imports, variables, and components.
4. Keep files small and focused.
5. Write self-explanatory code instead of relying on comments.
6. Keep code readable and consistent throughout the project.

## Next.js Guidelines

1. Prefer Server Components by default.
2. Add `"use client"` only when client-side features (hooks, event handlers, browser APIs) are required.
3. Use the Next.js `Link` component for internal navigation.
4. Use the Next.js `Image` component instead of `<img>` unless there is a specific reason not to.
