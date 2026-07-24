---
name: ui-development
description: Use this skill to create, modify, or refactor React/Next.js frontend code.
---

# React / Next.js Frontend

## Project Structure

- Routes are stored in `app`.
- Shared UI components are stored in `components`.
- Custom hooks are stored in `lib/hooks`.
- Store application-wide constants in `lib/constants`.
- Store pure utility functions in `lib/utils`.
- Store API clients and request utilities in `lib/api`.
- `lib/index.ts` may be used as a barrel file for shared utilities.
- Static assets are stored in `public`.
- Global styles and SCSS modules are stored in `styles`.

## Naming Conventions

- Use `PascalCase` for components, interfaces, types, and enums.
- Use `camelCase` for variables, functions, hooks, and props.
- Use `kebab-case` for all file and folder names.
- Use `CONSTANT_CASE` for constants and enum keys.

## Imports

- Use `@/*` aliases except for imports from the same directory or its child directories.
- Group imports into exactly three blocks:
  1. Built-in packages and third-party libraries.
  2. Components.
  3. Everything else (hooks, lib, services, types, constants, styles, etc.).
- Do not add comments between import groups.

## Components

- Prefer functional components.
- Keep components focused on a single responsibility.
- Extract reusable UI into shared components.
- Prefer composition over prop drilling.
- Do not create helper functions unless it is the last reasonable option.
- Do not create helper functions for one-time use.
- Do not edit Shadcn UI components inside `components/ui` unless explicitly requested.
- Create a new component when a file grows beyond ~500 lines (excluding imports, styles, and simple type declarations).
- Split a component when it has more than two distinct responsibilities.
- Consider splitting when the render contains more than three major JSX blocks or deeply nested conditional logic.
- Group related subcomponents under a feature folder when splitting.

## TypeScript

- Avoid using `any`.
- Use interfaces for component props.
- Reuse existing types whenever possible.
- Prefer type inference when it improves readability.
- Use Tailwind CSS utility classes whenever possible.
- Do not use arbitrary Tailwind values.

## Code Quality

- Write self-explanatory code instead of relying on comments.

## Next.js

- Prefer Server Components by default.
- Use `next/link` for internal navigation.
- Use `next/image` instead of `<img>` unless there is a specific reason not to.
- Always provide an `alt` attribute for images.
