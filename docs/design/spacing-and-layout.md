# Spacing and Layout

## Page structure

Pages render inside the shared layout, which has a top bar, a side menu of `15rem` (`--trazza-sidebar-width`) and a content area.

| Class | Purpose |
|:--|:--|
| `.trazza-page` | Page container with `1.5rem` padding and a maximum width of `76rem` |
| `.trazza-page-header` | Title area with space between title and actions |
| `.trazza-panel` | White panel with a `1px` border, `12px` radius and `1.25rem` padding |

## Grid

`.trazza-grid` is a 12-column grid with a `1rem` gap. Children span all 12 columns by default and use span classes from a breakpoint on:

- `.span-3-md` to `.span-8-md` from 768 px.
- `.span-3-lg` to `.span-8-lg` from 1024 px.

## Form layout

| Class | Behavior |
|:--|:--|
| `.form-grid` | Auto-fit columns of at least `14rem` |
| `.grid-3` | One column, then 2fr 1fr 1fr from 576 px |
| `.form-actions` | Row of form buttons |

## Spacing utilities

| Class | Value |
|:--|:--|
| `.mt-1`, `.mb-1` | 0.25rem |
| `.mt-2`, `.mb-2` | 0.5rem |
| `.mt-3`, `.mb-3` | 1rem |
| `.row`, `.row-between`, `.wrap`, `.stack` | Flex helpers for rows and stacks |

## Corner radius

- Panels: 12 px.
- Buttons and form fields: 8 px.
- Tags: fully rounded.
- Avatars: circle.
