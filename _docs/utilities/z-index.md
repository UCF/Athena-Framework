---
layout: docs
title: Z-index
description: Change the stacking order of positioned elements with Bootstrap 5's z-index utilities.
tags: utilities
---

Change the stacking order of an element with `.z-{value}`. The values are `-1`, `0`, `1`, `2`, and `3` (written `.z-n1` for `-1`).

`z-index` only affects elements with a `position` other than `static`. Add a [position class]({{ '/utilities/position' | url }}) as well.

{% example %}
<div class="position-relative" style="height: 200px;">
  <div class="z-3 position-absolute bg-secondary p-5" style="top: 0; left: 0;">z-3</div>
  <div class="z-2 position-absolute bg-dark p-5" style="top: 1.5rem; left: 1.5rem;">z-2</div>
  <div class="z-1 position-absolute bg-default p-5" style="top: 3rem; left: 3rem;">z-1</div>
  <div class="z-0 position-absolute bg-primary p-5" style="top: 4.5rem; left: 4.5rem;">z-0</div>
  <div class="z-n1 position-absolute bg-light p-5" style="top: 6rem; left: 6rem;">z-n1</div>
</div>
{% endexample %}

These low values are for layering parts within a component, such as a link above a [stretched link]({{ '/utilities/stretched-links' | url }}). They aren't meant for layering whole components.

## Component z-index scale

Athena raises Bootstrap's component z-index values so overlays sit just under or above the official UCF header, which uses `10000`. Dropdowns, sticky, and fixed elements stay below the header (9070 to 9090). Offcanvas panels, modals, popovers, tooltips, and toasts sit above it (10005 to 10050). The values are in the `$zindex-*` Sass variables.

If your own CSS needs a z-index for a site-wide element, pick a value against this scale so it doesn't cover the UCF header.
