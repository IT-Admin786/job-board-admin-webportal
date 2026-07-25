---
name: create-react-component
description: Create a new common or feature React component. Use this skill when the user asks to create a new React component.
---

# Overview

This skill is used to create a **new React component**. The component can be a **common** component or a **feature** component.

## Terminologies

1. **Common Component**: A reusable component shared across multiple features, stored in `components`.
2. **Feature Component**: A component specific to a single feature or route, colocated with the feature or grouped under `components/<feature>`.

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
