---
name: create-react-component
description: Create a new common or feature React component. Use this skill when the user asks to create any and all new React component.
---

# Overview

This skill is used to create a **new React component**. The component can be a **common** component or a **feature** component.

## Terminologies

1. **Common Component**: A reusable component shared across multiple features, stored in `components`.
2. **Feature Component**: A component specific to a single feature or route, colocated with the feature or grouped under `components/<feature>`.

## Creating a Common Component

1. Keep it generic and independent of business logic.
2. Design it for reuse across multiple features or routes.
3. Accept configurable props instead of hardcoded values.
4. Prefer Server Components by default.
5. Use the Next.js `Link` component for internal navigation.
6. Use the Next.js `Image` component instead of `<img>` unless there is a specific reason not to, and add a mandatory `alt` attribute with value.

## Creating a Feature Component

1. Place the component alongside its feature or under `components/<feature>`.
2. Keep feature-specific logic inside the component.
3. Split the component if it grows beyond ~500 lines or has more than two responsibilities.
4. Extract reusable pieces into shared components from when appropriate.
