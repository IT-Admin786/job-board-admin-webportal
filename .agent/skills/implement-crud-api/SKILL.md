---
name: integrate-crud-api
description: Integrate CRUD REST api for a module. Use this skill whenever user asks to integrate any api, integrate CRUD api, update any api integration.
---

# Overview

This skill is used to integrate any REST APIs for a module like country module, state module, role module, etc.

## Terminologies

1. list: API to fetch list data for the table.
2. create: API to create a new record.
3. update: API to update an existing record.
4. delete: API to delete an existing record.

## Common Guidelines

1. Create separate functions inside `@/lib/api/path/to/module` for each api call.
2. Use react-query for update, delete, and create api calls and server side fetch for list api call.

## List

1. Fetch data inside the `page.tsx` file on the server and pass it to the list client component for list api.
2. Display the error inside the table if any error occurs during fetch request.
3. Add any filters, sorting to the searchParams using `useQueryParams` custom hook.
