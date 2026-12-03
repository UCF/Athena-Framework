---
layout: docs
title: Grid system
description: Use Athena's mobile-first flexbox grid to build layouts of all shapes and sizes with a twelve column system, five responsive tiers, gutter utilities, Sass variables and mixins, and dozens of predefined classes.
tags: layout
---

Athena's grid is Bootstrap 5's mobile-first flexbox grid. It's based on a 12 column layout and has five tiers, one for each [responsive breakpoint]({{ '/layout/overview' | url }}#responsive-breakpoints). You can use it with predefined classes or with Sass mixins.

Athena differs from Bootstrap 5 in two ways: there is no `xxl` tier, and the default gutter is 30px instead of 1.5rem.


## Contents

{:toc}


## How it works

The grid uses a series of containers, rows, and columns to lay out and align content. Below is an example, followed by a breakdown of how it comes together.

<div class="afd-example afd-example-row">
<div class="container">
  <div class="row">
    <div class="col-sm">
      One of three columns
    </div>
    <div class="col-sm">
      One of three columns
    </div>
    <div class="col-sm">
      One of three columns
    </div>
  </div>
</div>
</div>

The example creates three equal-width columns on small, medium, large, and extra large viewports. The columns are centered on the page by the parent `.container`.

- **Containers center and pad your content.** Use `.container` for a responsive fixed width, `.container-fluid` for full width, or `.container-{breakpoint}` for full width until a breakpoint. See [containers]({{ '/layout/overview' | url }}#containers).
- **Rows wrap columns.** Each column has horizontal `padding` (the gutter), and rows use negative margins to line the content of the first and last columns up with the container edge. Gutter width is controlled by the `--bs-gutter-x` and `--bs-gutter-y` custom properties on the row.
- **Columns are the only immediate children of rows.** Place content inside columns.
- **Columns without a set width share the row equally.** Four `.col-sm` columns are each 25% wide from the small breakpoint up.
- **Numbered column classes span part of the 12 columns.** Three equal columns are `.col-sm-4` each. Column widths are percentages, so they stay fluid relative to their parent.
- **Gutters are adjustable.** Use the [gutter utilities](#gutters) (`.g-*`, `.gx-*`, `.gy-*`) on a row, or `.g-0` to remove gutters.
- **Tiers are min-width based.** `.col-sm-4` applies at small and every tier above it.


## Grid options

Grid breakpoints and container widths are set in pixels, because the viewport width is in pixels and doesn't change with the font size.

<div class="table-responsive">
<table class="table table-bordered table-striped">
  <thead>
    <tr>
      <th></th>
      <th class="text-center" scope="col">
        Extra small<br>
        <small>&lt;576px</small>
      </th>
      <th class="text-center" scope="col">
        Small<br>
        <small>&ge;576px</small>
      </th>
      <th class="text-center" scope="col">
        Medium<br>
        <small>&ge;768px</small>
      </th>
      <th class="text-center" scope="col">
        Large<br>
        <small>&ge;992px</small>
      </th>
      <th class="text-center" scope="col">
        Extra large<br>
        <small>&ge;1200px</small>
      </th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th class="text-nowrap" scope="row">Max container width</th>
      <td>None (auto)</td>
      <td>540px</td>
      <td>720px</td>
      <td>960px</td>
      <td>1140px</td>
    </tr>
    <tr>
      <th class="text-nowrap" scope="row">Class prefix</th>
      <td><code>.col-</code></td>
      <td><code>.col-sm-</code></td>
      <td><code>.col-md-</code></td>
      <td><code>.col-lg-</code></td>
      <td><code>.col-xl-</code></td>
    </tr>
    <tr>
      <th class="text-nowrap" scope="row"># of columns</th>
      <td colspan="5">12</td>
    </tr>
    <tr>
      <th class="text-nowrap" scope="row">Gutter width</th>
      <td colspan="5">30px (15px on each side of a column)</td>
    </tr>
    <tr>
      <th class="text-nowrap" scope="row">Custom gutters</th>
      <td colspan="5">Yes</td>
    </tr>
    <tr>
      <th class="text-nowrap" scope="row">Nestable</th>
      <td colspan="5">Yes</td>
    </tr>
    <tr>
      <th class="text-nowrap" scope="row">Column ordering</th>
      <td colspan="5">Yes</td>
    </tr>
  </tbody>
</table>
</div>


## Auto-layout columns

Use breakpoint-specific column classes for column sizing without an explicit numbered class like `.col-sm-6`.

### Equal-width

These two grid layouts apply to every viewport, from `xs` to `xl`. Add any number of unit-less classes for each breakpoint you need and every column will be the same width.

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row">
    <div class="col">
      1 of 2
    </div>
    <div class="col">
      2 of 2
    </div>
  </div>
  <div class="row">
    <div class="col">
      1 of 3
    </div>
    <div class="col">
      2 of 3
    </div>
    <div class="col">
      3 of 3
    </div>
  </div>
</div>
{% endexample %}
</div>

### Setting one column width

Set the width of one column and the sibling columns resize around it. You can use predefined grid classes (as shown below), grid mixins, or inline widths.

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row">
    <div class="col">
      1 of 3
    </div>
    <div class="col-6">
      2 of 3 (wider)
    </div>
    <div class="col">
      3 of 3
    </div>
  </div>
  <div class="row">
    <div class="col">
      1 of 3
    </div>
    <div class="col-5">
      2 of 3 (wider)
    </div>
    <div class="col">
      3 of 3
    </div>
  </div>
</div>
{% endexample %}
</div>

### Variable width content

Use `.col-{breakpoint}-auto` classes to size columns based on the natural width of their content.

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row justify-content-md-center">
    <div class="col col-lg-2">
      1 of 3
    </div>
    <div class="col-md-auto">
      Variable width content
    </div>
    <div class="col col-lg-2">
      3 of 3
    </div>
  </div>
  <div class="row">
    <div class="col">
      1 of 3
    </div>
    <div class="col-md-auto">
      Variable width content
    </div>
    <div class="col col-lg-2">
      3 of 3
    </div>
  </div>
</div>
{% endexample %}
</div>

### Equal-width multi-line

Create equal-width columns that span multiple lines by inserting a `.w-100` where you want the columns to break to a new line. Make the breaks responsive by mixing `.w-100` with [display utilities]({{ '/utilities/display-property' | url }}).

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row">
    <div class="col">col</div>
    <div class="col">col</div>
    <div class="w-100"></div>
    <div class="col">col</div>
    <div class="col">col</div>
  </div>
</div>
{% endexample %}
</div>


## Responsive classes

The grid has five tiers of predefined classes: extra small, small, medium, large, and extra large.

### All breakpoints

For grids that are the same on every viewport, use the `.col` and `.col-*` classes. Use a numbered class when you need a particular width; otherwise use `.col`.

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row">
    <div class="col">col</div>
    <div class="col">col</div>
    <div class="col">col</div>
    <div class="col">col</div>
  </div>
  <div class="row">
    <div class="col-8">col-8</div>
    <div class="col-4">col-4</div>
  </div>
</div>
{% endexample %}
</div>

### Stacked to horizontal

A single set of `.col-sm-*` classes creates a grid that starts stacked on extra small viewports and becomes horizontal at the small breakpoint.

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row">
    <div class="col-sm-8">col-sm-8</div>
    <div class="col-sm-4">col-sm-4</div>
  </div>
  <div class="row">
    <div class="col-sm">col-sm</div>
    <div class="col-sm">col-sm</div>
    <div class="col-sm">col-sm</div>
  </div>
</div>
{% endexample %}
</div>

### Mix and match

Combine classes for different tiers as needed.

<div class="afd-example-row">
{% example %}
<div class="container">
  <!-- Stack the columns on mobile by making one full-width and the other half-width -->
  <div class="row">
    <div class="col-12 col-md-8">.col-12 .col-md-8</div>
    <div class="col-6 col-md-4">.col-6 .col-md-4</div>
  </div>

  <!-- Columns start at 50% wide on mobile and bump up to 33.3% wide on desktop -->
  <div class="row">
    <div class="col-6 col-md-4">.col-6 .col-md-4</div>
    <div class="col-6 col-md-4">.col-6 .col-md-4</div>
    <div class="col-6 col-md-4">.col-6 .col-md-4</div>
  </div>

  <!-- Columns are always 50% wide, on mobile and desktop -->
  <div class="row">
    <div class="col-6">.col-6</div>
    <div class="col-6">.col-6</div>
  </div>
</div>
{% endexample %}
</div>

### Row columns

Use the responsive `.row-cols-*` classes on a row to set how many columns appear per line, without adding classes to each column. Use `.row-cols-auto` to give each column its natural width. This is the v2 replacement for v1's card decks and card columns.

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row row-cols-1 row-cols-sm-2 row-cols-md-4">
    <div class="col">Column</div>
    <div class="col">Column</div>
    <div class="col">Column</div>
    <div class="col">Column</div>
  </div>
</div>
{% endexample %}
</div>

You can still set a width on an individual column; it overrides the row setting.

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row row-cols-4">
    <div class="col">Column</div>
    <div class="col">Column</div>
    <div class="col-6">Column</div>
    <div class="col">Column</div>
  </div>
</div>
{% endexample %}
</div>


## Gutters

Gutters are the padding between columns. Athena's default gutter is 30px: 15px on each side of a column. Change gutters with responsive classes on the `.row`. The values follow the [spacing scale]({{ '/utilities/spacing' | url }}): `0` through `5`.

| Class | Effect |
| --- | --- |
| `.gx-*` | Horizontal gutter width |
| `.gy-*` | Vertical gutter between wrapped rows of columns |
| `.g-*` | Both horizontal and vertical gutters |
| `.g-0` | Removes gutters (replaces v1's `.no-gutters`) |

All of these have responsive variants, such as `.g-md-0` or `.gx-lg-5`.

### Horizontal gutters

Gutters are column padding, so a background on the column itself hides them. The examples below put the background on an inner element instead. Wide horizontal gutters can overflow the viewport on small screens; wrap the row in a `.container` or add `.overflow-hidden` to the parent.

{% example %}
<div class="container overflow-hidden">
  <div class="row gx-5">
    <div class="col">
      <div class="p-3 border bg-light">Custom column padding</div>
    </div>
    <div class="col">
      <div class="p-3 border bg-light">Custom column padding</div>
    </div>
  </div>
</div>
{% endexample %}

### Vertical gutters

`.gy-*` adds space between columns that wrap onto new lines.

{% example %}
<div class="container overflow-hidden">
  <div class="row gy-4">
    <div class="col-6">
      <div class="p-3 border bg-light">Custom column padding</div>
    </div>
    <div class="col-6">
      <div class="p-3 border bg-light">Custom column padding</div>
    </div>
    <div class="col-6">
      <div class="p-3 border bg-light">Custom column padding</div>
    </div>
    <div class="col-6">
      <div class="p-3 border bg-light">Custom column padding</div>
    </div>
  </div>
</div>
{% endexample %}

### No gutters

`.g-0` removes the negative margins from the row and the horizontal padding from its immediate child columns. For edge-to-edge layouts, drop the `.container` or use `.container-fluid` as well.

<div class="afd-example-row">
{% example %}
<div class="row g-0">
  <div class="col-sm-6 col-md-8">.col-sm-6 .col-md-8</div>
  <div class="col-6 col-md-4">.col-6 .col-md-4</div>
</div>
{% endexample %}
</div>


## Alignment

Use [flexbox utilities]({{ '/utilities/flexbox' | url }}) to align columns vertically and horizontally.

### Vertical alignment

<div class="afd-example-row afd-example-row-flex-cols">
{% example %}
<div class="container">
  <div class="row align-items-start">
    <div class="col">
      One of three columns
    </div>
    <div class="col">
      One of three columns
    </div>
    <div class="col">
      One of three columns
    </div>
  </div>
  <div class="row align-items-center">
    <div class="col">
      One of three columns
    </div>
    <div class="col">
      One of three columns
    </div>
    <div class="col">
      One of three columns
    </div>
  </div>
  <div class="row align-items-end">
    <div class="col">
      One of three columns
    </div>
    <div class="col">
      One of three columns
    </div>
    <div class="col">
      One of three columns
    </div>
  </div>
</div>
{% endexample %}
</div>

<div class="afd-example-row afd-example-row-flex-cols">
{% example %}
<div class="container">
  <div class="row">
    <div class="col align-self-start">
      One of three columns
    </div>
    <div class="col align-self-center">
      One of three columns
    </div>
    <div class="col align-self-end">
      One of three columns
    </div>
  </div>
</div>
{% endexample %}
</div>

### Horizontal alignment

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row justify-content-start">
    <div class="col-4">
      One of two columns
    </div>
    <div class="col-4">
      One of two columns
    </div>
  </div>
  <div class="row justify-content-center">
    <div class="col-4">
      One of two columns
    </div>
    <div class="col-4">
      One of two columns
    </div>
  </div>
  <div class="row justify-content-end">
    <div class="col-4">
      One of two columns
    </div>
    <div class="col-4">
      One of two columns
    </div>
  </div>
  <div class="row justify-content-around">
    <div class="col-4">
      One of two columns
    </div>
    <div class="col-4">
      One of two columns
    </div>
  </div>
  <div class="row justify-content-between">
    <div class="col-4">
      One of two columns
    </div>
    <div class="col-4">
      One of two columns
    </div>
  </div>
  <div class="row justify-content-evenly">
    <div class="col-4">
      One of two columns
    </div>
    <div class="col-4">
      One of two columns
    </div>
  </div>
</div>
{% endexample %}
</div>

### Column wrapping

If more than 12 columns are placed within a single row, each group of extra columns wraps onto a new line as one unit.

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row">
    <div class="col-9">.col-9</div>
    <div class="col-4">.col-4<br>Since 9 + 4 = 13 &gt; 12, this 4-column-wide div gets wrapped onto a new line as one contiguous unit.</div>
    <div class="col-6">.col-6<br>Subsequent columns continue along the new line.</div>
  </div>
</div>
{% endexample %}
</div>

### Column breaks

To break columns to a new line without a new `.row`, add an element with `.w-100` where you want the break.

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row">
    <div class="col-6 col-sm-3">.col-6 .col-sm-3</div>
    <div class="col-6 col-sm-3">.col-6 .col-sm-3</div>

    <!-- Force next columns to break to new line -->
    <div class="w-100"></div>

    <div class="col-6 col-sm-3">.col-6 .col-sm-3</div>
    <div class="col-6 col-sm-3">.col-6 .col-sm-3</div>
  </div>
</div>
{% endexample %}
</div>

Apply the break at specific breakpoints with [display utilities]({{ '/utilities/display-property' | url }}).

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row">
    <div class="col-6 col-sm-4">.col-6 .col-sm-4</div>
    <div class="col-6 col-sm-4">.col-6 .col-sm-4</div>

    <!-- Force next columns to break to new line at md breakpoint and up -->
    <div class="w-100 d-none d-md-block"></div>

    <div class="col-6 col-sm-4">.col-6 .col-sm-4</div>
    <div class="col-6 col-sm-4">.col-6 .col-sm-4</div>
  </div>
</div>
{% endexample %}
</div>


## Reordering

v1's `.push-*` and `.pull-*` classes are gone. Use the order and offset classes below instead.

### Order classes

Use `.order-*` to control the **visual order** of columns. The classes are responsive and run from `.order-0` through `.order-5`, plus `.order-first` and `.order-last`. Visual order doesn't change the reading or tab order for keyboard and screen reader users, so keep the source order meaningful.

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row">
    <div class="col">
      First in DOM, no order applied
    </div>
    <div class="col order-5">
      Second in DOM, with a larger order
    </div>
    <div class="col order-1">
      Third in DOM, with an order of 1
    </div>
  </div>
</div>
{% endexample %}
</div>

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row">
    <div class="col order-last">
      First in DOM, ordered last
    </div>
    <div class="col">
      Second in DOM, unordered
    </div>
    <div class="col order-first">
      Third in DOM, ordered first
    </div>
  </div>
</div>
{% endexample %}
</div>

### Offsetting columns

Move columns to the right with responsive `.offset-*` classes. These increase the left margin of a column by `*` columns. For example, `.offset-md-4` moves `.col-md-4` over four columns.

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row">
    <div class="col-md-4">.col-md-4</div>
    <div class="col-md-4 offset-md-4">.col-md-4 .offset-md-4</div>
  </div>
  <div class="row">
    <div class="col-md-3 offset-md-3">.col-md-3 .offset-md-3</div>
    <div class="col-md-3 offset-md-3">.col-md-3 .offset-md-3</div>
  </div>
  <div class="row">
    <div class="col-md-6 offset-md-3">.col-md-6 .offset-md-3</div>
  </div>
</div>
{% endexample %}
</div>

Reset an offset at a larger breakpoint with `.offset-{breakpoint}-0`.

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row">
    <div class="col-sm-5 col-md-6">.col-sm-5 .col-md-6</div>
    <div class="col-sm-5 offset-sm-2 col-md-6 offset-md-0">.col-sm-5 .offset-sm-2 .col-md-6 .offset-md-0</div>
  </div>
  <div class="row">
    <div class="col-sm-6 col-md-5 col-lg-6">.col-sm-6 .col-md-5 .col-lg-6</div>
    <div class="col-sm-6 col-md-5 offset-md-2 col-lg-6 offset-lg-0">.col-sm-6 .col-md-5 .offset-md-2 .col-lg-6 .offset-lg-0</div>
  </div>
</div>
{% endexample %}
</div>

### Margin utilities

Flex columns can also be pushed apart with margin utilities such as `.ms-auto` and `.me-auto`.

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row">
    <div class="col-md-4">.col-md-4</div>
    <div class="col-md-4 ms-auto">.col-md-4 .ms-auto</div>
  </div>
  <div class="row">
    <div class="col-auto me-auto">.col-auto .me-auto</div>
    <div class="col-auto">.col-auto</div>
  </div>
</div>
{% endexample %}
</div>


## Nesting

To nest content, add a new `.row` and set of columns inside an existing column. Nested rows should include columns that add up to 12 or fewer.

<div class="afd-example-row">
{% example %}
<div class="container">
  <div class="row">
    <div class="col-sm-9">
      Level 1: .col-sm-9
      <div class="row">
        <div class="col-8 col-sm-6">
          Level 2: .col-8 .col-sm-6
        </div>
        <div class="col-4 col-sm-6">
          Level 2: .col-4 .col-sm-6
        </div>
      </div>
    </div>
  </div>
</div>
{% endexample %}
</div>


## Sass

When you compile Athena's Sass source, you can use its variables and mixins to build semantic layouts. The predefined grid classes are generated from the same variables and mixins.

### Variables

These are Athena's values. They override Bootstrap's defaults, which add an `xxl` tier and use a 1.5rem gutter.

{% highlight 'scss' %}
$grid-columns:      12;
$grid-gutter-width: 30px;

$grid-breakpoints: (
  xs: 0,
  sm: 576px,
  md: 768px,
  lg: 992px,
  xl: 1200px
);

$container-max-widths: (
  sm: 540px,
  md: 720px,
  lg: 960px,
  xl: 1140px
);
{% endhighlight %}

### Mixins

{% highlight 'scss' %}
// Creates a wrapper for a series of columns
@include make-row();

// Make the element grid-ready (applying everything but the width)
@include make-col-ready();

// Set a column width, optionally out of a custom number of columns
@include make-col($size, $columns: $grid-columns);

// Offset with margins
@include make-col-offset($size, $columns: $grid-columns);
{% endhighlight %}

### Example usage

This creates a two-column layout with a gutter between the columns.

{% highlight 'scss' %}
.example-container {
  @include make-container();
  width: 800px;
}

.example-row {
  @include make-row();
}

.example-content-main {
  @include make-col-ready();

  @include media-breakpoint-up(sm) {
    @include make-col(6);
  }
  @include media-breakpoint-up(lg) {
    @include make-col(8);
  }
}

.example-content-secondary {
  @include make-col-ready();

  @include media-breakpoint-up(sm) {
    @include make-col(6);
  }
  @include media-breakpoint-up(lg) {
    @include make-col(4);
  }
}
{% endhighlight %}

### Customizing the grid

Change `$grid-columns`, `$grid-gutter-width`, `$grid-breakpoints`, or `$container-max-widths` before importing Athena's source, then recompile. Doing so generates a new set of column, offset, order, gutter, and responsive utility classes.

{% callout 'warning' %}
#### Keep Athena's breakpoints on UCF sites

We left out Bootstrap's `xxl` tier on purpose. Adding it widens `.container` to 1320px at 1400px and up, which changes the layout of every UCF site built on Athena.
{% endcallout %}
