---
name: create-crud-ui
description: Create CRUD ui for a module. Use this skill whenever user asks to create CRUD UI, implement CRUD UI, update CRUD UI.
---

# Overview

This skill is used to create CRUD UI for a module like country module, state module, role module, etc.

## Terminologies

1. List: This is the page where user can see all the records of a module inside a data table, named `{module_name}-list`.
2. Create: This is a page or modal where user can create a new record of a module, named `{module_name}-detail/modal`.
3. Update: This is a page or modal where user can update an existing record of a module, shares same file as the create page/modal.
4. Delete: This is an action where user can delete a record of a module.
5. Route folder: This is the route folder inside app folder.

## Common Guidelines

1. Create a separate component for list, create, edit, and delete inside the route folder.
2. Create types, constants, functions that are not common inside the same file.
3. Use a single component for create and edit.
4. Ask the user for the table structure, so ui can be created accordingly.
5. Create stub for `useForm` hook and its schemas, types, default values inside the `@/schema/{module-name}` folder.
6. To decide between a page or modal for creat/update, check if the fields are able to fit in a modal without a scroll bar, if yes, use a modal else use a page.
7. To watch the form values, use `useWatch` hook from react-hook-form so react compiler won't complain about memoization.

## List

1. Always use the `useTable` hook to create a table which creates a `useReactTable` provided by tanstack table.
2. Use `CommonTable` component to create a table.
3. The table should have status, an action menu for edit and delete.
4. The page should have a title, subtitle, search and create button, use `TableHeaderComponent` to create all this in a single header.
5. Use `CommonPagination` component to create pagination.
6. Fetch data inside the `page.tsx` file on the server and pass it to the list client component.

## Update

1. Make sure all the text correctly shifts from 'Create' to 'Update' when updating on the page/modal.

## Delete

1. Make sure to add a confirmation modal popup before deleting the record.
