---
layout: docs
title: Overview
description: Components and options for laying out your project, including containers, responsive breakpoints, and the z-index scale.
tags: layout
---

Athena includes several options for laying out your project: wrapping containers, a flexbox [grid system]({{ '/layout/grid' | url }}), and responsive [layout utilities]({{ '/layout/utilities-for-layout' | url }}).


## Contents

{:toc}


## Containers

Containers are the most basic layout element in Athena and are **required when using the default grid system**. They center your content and pad it horizontally. Containers can be nested, but most layouts don't need it.

Athena has three kinds of container:

- **`.container`** sets a `max-width` at each breakpoint.
- **`.container-fluid`** is `width: 100%` at every breakpoint.
- **`.container-{breakpoint}`** is `width: 100%` until the given breakpoint, then behaves like `.container`.

### Default container

<div class="afd-example">
  <div class="afd-example-container">
    <div class="afd-example-container-header"></div>
    <div class="afd-example-container-sidebar"></div>
    <div class="afd-example-container-body"></div>
  </div>
</div>

{% highlight 'html' %}
<div class="container">
  <!-- Content here -->
</div>
{% endhighlight %}

### Fluid container

Use `.container-fluid` for a full width container that spans the entire width of the viewport.

<div class="afd-example">
  <div class="afd-example-container afd-example-container-fluid">
    <div class="afd-example-container-header"></div>
    <div class="afd-example-container-sidebar"></div>
    <div class="afd-example-container-body"></div>
  </div>
</div>

{% highlight 'html' %}
<div class="container-fluid">
  ...
</div>
{% endhighlight %}

### Responsive containers

Responsive containers stay 100% wide until their breakpoint, then pick up the fixed `max-width` for that breakpoint and every one above it.

{% highlight 'html' %}
<div class="container-sm">100% wide until small breakpoint</div>
<div class="container-md">100% wide until medium breakpoint</div>
<div class="container-lg">100% wide until large breakpoint</div>
<div class="container-xl">100% wide until extra large breakpoint</div>
{% endhighlight %}

The table shows each container's `max-width` at each breakpoint.

<div class="table-responsive">
<table class="table table-bordered">
  <thead>
    <tr>
      <th></th>
      <th scope="col">Extra small<br><small>&lt;576px</small></th>
      <th scope="col">Small<br><small>&ge;576px</small></th>
      <th scope="col">Medium<br><small>&ge;768px</small></th>
      <th scope="col">Large<br><small>&ge;992px</small></th>
      <th scope="col">Extra large<br><small>&ge;1200px</small></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row"><code>.container</code></th>
      <td>100%</td>
      <td>540px</td>
      <td>720px</td>
      <td>960px</td>
      <td>1140px</td>
    </tr>
    <tr>
      <th scope="row"><code>.container-sm</code></th>
      <td>100%</td>
      <td>540px</td>
      <td>720px</td>
      <td>960px</td>
      <td>1140px</td>
    </tr>
    <tr>
      <th scope="row"><code>.container-md</code></th>
      <td>100%</td>
      <td>100%</td>
      <td>720px</td>
      <td>960px</td>
      <td>1140px</td>
    </tr>
    <tr>
      <th scope="row"><code>.container-lg</code></th>
      <td>100%</td>
      <td>100%</td>
      <td>100%</td>
      <td>960px</td>
      <td>1140px</td>
    </tr>
    <tr>
      <th scope="row"><code>.container-xl</code></th>
      <td>100%</td>
      <td>100%</td>
      <td>100%</td>
      <td>100%</td>
      <td>1140px</td>
    </tr>
    <tr>
      <th scope="row"><code>.container-fluid</code></th>
      <td>100%</td>
      <td>100%</td>
      <td>100%</td>
      <td>100%</td>
      <td>100%</td>
    </tr>
  </tbody>
</table>
</div>

Athena has no `.container-xxl`. See [the grid page]({{ '/layout/grid' | url }}#customizing-the-grid) for why.


## Responsive breakpoints

Athena is mobile first. Styles apply at a minimum viewport width and scale up from there. These are the breakpoints used throughout the source Sass for layout, the grid, and components:

| Breakpoint | Class infix | Dimensions |
| --- | --- | --- |
| Extra small | None | &lt;576px |
| Small | `sm` | &ge;576px |
| Medium | `md` | &ge;768px |
| Large | `lg` | &ge;992px |
| Extra large | `xl` | &ge;1200px |

Bootstrap 5 adds a sixth breakpoint, `xxl` at 1400px. Athena does not.

### Min-width

{% highlight 'scss' %}
// Source mixins

// No media query necessary for xs breakpoint as it's effectively `@media (min-width: 0) { ... }`
@include media-breakpoint-up(sm) { ... }
@include media-breakpoint-up(md) { ... }
@include media-breakpoint-up(lg) { ... }
@include media-breakpoint-up(xl) { ... }

// Usage
@include media-breakpoint-up(sm) {
  .some-class {
    display: block;
  }
}
{% endhighlight %}

These compile to:

{% highlight 'scss' %}
// Small devices (landscape phones, 576px and up)
@media (min-width: 576px) { ... }

// Medium devices (tablets, 768px and up)
@media (min-width: 768px) { ... }

// Large devices (desktops, 992px and up)
@media (min-width: 992px) { ... }

// Extra large devices (large desktops, 1200px and up)
@media (min-width: 1200px) { ... }
{% endhighlight %}

### Max-width

Occasionally we use media queries that go the other direction (the given screen size *or smaller*).

{% callout 'warning' %}
#### Changed from v1

In Bootstrap 5, `media-breakpoint-down()` takes the breakpoint you want to stay *below*. `media-breakpoint-down(md)` now means "smaller than 768px". In v1 the same call meant "smaller than 992px". Check any custom Sass that uses this mixin when you upgrade.
{% endcallout %}

{% highlight 'scss' %}
// No media query necessary for xs breakpoint as it's effectively `@media (max-width: 0) { ... }`
@include media-breakpoint-down(sm) { ... }
@include media-breakpoint-down(md) { ... }
@include media-breakpoint-down(lg) { ... }
@include media-breakpoint-down(xl) { ... }
{% endhighlight %}

These compile to:

{% highlight 'scss' %}
// Extra small devices (portrait phones, less than 576px)
@media (max-width: 575.98px) { ... }

// Small devices (landscape phones, less than 768px)
@media (max-width: 767.98px) { ... }

// Medium devices (tablets, less than 992px)
@media (max-width: 991.98px) { ... }

// Large devices (desktops, less than 1200px)
@media (max-width: 1199.98px) { ... }
{% endhighlight %}

The `.02px` offset works around browsers that round fractional viewport widths.

### Single breakpoint

Target a single segment of screen sizes with `media-breakpoint-only()`.

{% highlight 'scss' %}
@include media-breakpoint-only(xs) { ... }
@include media-breakpoint-only(sm) { ... }
@include media-breakpoint-only(md) { ... }
@include media-breakpoint-only(lg) { ... }
@include media-breakpoint-only(xl) { ... }
{% endhighlight %}

For example, `media-breakpoint-only(md)` compiles to:

{% highlight 'scss' %}
@media (min-width: 768px) and (max-width: 991.98px) { ... }
{% endhighlight %}

### Between breakpoints

`media-breakpoint-between()` spans from the minimum width of the first breakpoint to just below the second.

{% highlight 'scss' %}
@include media-breakpoint-between(md, xl) { ... }
{% endhighlight %}

Which compiles to:

{% highlight 'scss' %}
// Example
// Apply styles starting from medium devices and up to large devices
@media (min-width: 768px) and (max-width: 1199.98px) { ... }
{% endhighlight %}


## Z-index

Several components use `z-index` to layer content. Athena's scale is built around the official UCF header, which sits at `z-index: 10000`. Navigation-level layers (dropdowns, sticky and fixed elements) stay below the header, so the header is never covered by a site's own navigation. Overlays (offcanvas, modals, popovers, tooltips, and toasts) sit above it, so they can cover the whole page.

This differs from Bootstrap 5, whose defaults run from 1000 to 1090.

{% highlight 'scss' %}
$zindex-dropdown:            9070;
$zindex-sticky:              9080;
$zindex-fixed:               9090;
$zindex-ucf-header:         10000; // Athena
$zindex-offcanvas-backdrop: 10005;
$zindex-offcanvas:          10008;
$zindex-modal-backdrop:     10010;
$zindex-modal:              10020;
$zindex-popover:            10030;
$zindex-tooltip:            10040;
$zindex-toast:              10050;
{% endhighlight %}

We don't recommend customizing these values. If you change one, you will likely need to change them all.

For one-off stacking within a component, use Bootstrap's z-index utilities (`.z-n1`, `.z-0`, `.z-1`, `.z-2`, `.z-3`). They are low values meant for overlapping siblings, not for the layers above.
