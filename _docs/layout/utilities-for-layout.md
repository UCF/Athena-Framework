---
layout: docs
title: Utilities for layout
description: Use responsive utility classes for showing, hiding, aligning, and spacing content.
tags: layout
---

Athena includes dozens of responsive utility classes for showing, hiding, aligning, and spacing content. This page is a primer on the ones that matter most for layout.


## Contents

{:toc}


## Changing `display`

Use the [display utilities]({{ '/utilities/display-property' | url }}) to toggle common values of the `display` property responsively. Mix them with the grid, content, or components to show or hide them at specific viewports. For example, `.d-none .d-md-block` hides an element below the medium breakpoint. These replace v1's `.hidden-*-up` and `.hidden-*-down` classes.


## Flexbox options

The grid and most components are built with flexbox, but Athena doesn't change every element to `display: flex`. Doing so would add many unnecessary overrides and change key browser behaviors.

Should you need to add `display: flex` to an element, do so with `.d-flex` or one of the responsive variants (e.g., `.d-sm-flex`). You need this class or `display` value to use the [flexbox utilities]({{ '/utilities/flexbox' | url }}) for sizing, alignment, spacing, and more.

For simple stacks of elements, `.vstack` and `.hstack` set up a vertical or horizontal flex layout in one class. Add `.gap-*` to space the items.


## Margin and padding

Use the `margin` and `padding` [spacing utilities]({{ '/utilities/spacing' | url }}) to control how elements and components are spaced. The scale runs from `0` to `5`, based on a `1rem` `$spacer`. Choose values for all viewports (e.g., `.me-3` for `margin-right: 1rem` in left-to-right text), or responsive variants for specific viewports (e.g., `.me-md-3` from the `md` breakpoint up).

Bootstrap 5 uses logical names: `s` (start) and `e` (end) replace v1's `l` and `r`. `.ml-*` and `.mr-*` are now `.ms-*` and `.me-*`; `.pl-*` and `.pr-*` are now `.ps-*` and `.pe-*`.

In flex and grid layouts, the `.gap-*`, `.row-gap-*`, and `.column-gap-*` utilities space children without margins on each one.


## Toggle `visibility`

When toggling `display` isn't needed, toggle the `visibility` of an element with the [visibility utilities]({{ '/utilities/visibility-property' | url }}). Invisible elements still affect the layout of the page but are hidden from visitors, including screen reader users.
