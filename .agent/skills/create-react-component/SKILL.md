---
name: create-react-component
description: Create a new common or feature React component. Use this skill when the user asks to create any and all new React component.
---

# Overview

This skill is used to create a **new React component**. The component can be a **common** component or a **feature** component.

## Terminologies

1. **Common Component**: A reusable component shared across multiple features, stored in `components`.
2. **Feature Component**: A component specific to a single feature or route, colocated with the feature or grouped under `components/<feature>`.

## Common Guidelines

1. Always use shadcn ui radix-ui based components in both common and feature components whenever possible.
2. Use either aria attributes or `sr-only` class, don't use both.
3. Write semantic html elements in favour of `div` and `span` elements.
4. Employ radix-ui if and only if shadcn ui components are not an option.
5. Split the component if it grows beyond ~500 lines or has more than two responsibilities.
6. Prefer Server Components by default.
7. Use the Next.js `Link` component for internal navigation.
8. Use the Next.js `Image` component instead of `<img>` unless there is a specific reason not to, and add a mandatory `alt` attribute with value.

## Creating a Common Component

1. Keep it generic and independent of business logic.
2. Design it for reuse across multiple features or routes.
3. Accept configurable props instead of hardcoded values.
4. Prefer Server Components by default.
5. Use the Next.js `Link` component for internal navigation.
6. Use the Next.js `Image` component instead of `<img>` unless there is a specific reason not to, and add a mandatory `alt` attribute with value.
7. Always use `cva` to create component variants.

## Creating a Feature Component

1. Place the component alongside its feature or under `components/<feature>`.
2. Keep feature-specific logic inside the component.
3. Extract reusable pieces into shared components from when appropriate.
