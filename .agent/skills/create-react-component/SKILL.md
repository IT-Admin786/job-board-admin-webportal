---
name: create-react-component
description: Create a new common or feature React component. Use this skill when the user asks to create a new React component.
---

# Overview

This skill is used to create a **new React component**. The component can be a **common** component or a **feature** component.

## Terminologies

1. **Common Component**: A reusable component shared across multiple features, stored in `components`.
2. **Feature Component**: A component specific to a single feature or route, colocated with the feature or grouped under `components/<feature>`.

## Naming Conventions

1. Component names should use `PascalCase`.
2. Component files and folders should use `kebab-case`.
3. Component props should use interfaces.

## Common Guidelines

1. Prefer functional components.
2. Keep components focused on a single responsibility.
3. Prefer composition over prop drilling.
4. Extract reusable UI into shared components.
5. Avoid helper functions unless they are reusable or the last reasonable option.
6. Do not edit Shadcn UI components inside `components/ui` unless explicitly requested.
7. Reuse existing components, hooks, and types whenever possible.
8. Use Tailwind CSS utilities and avoid arbitrary values.

## Creating a Common Component

1. Place the component under `components`.
2. Keep it generic and independent of business logic.
3. Design it for reuse across multiple features or routes.
4. Accept configurable props instead of hardcoded values.

## Creating a Feature Component

1. Place the component alongside its feature or under `components/<feature>`.
2. Keep feature-specific logic inside the component.
3. Split the component if it grows beyond ~500 lines or has more than two responsibilities.
4. Extract reusable pieces into shared components when appropriate.
