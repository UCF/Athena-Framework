---
layout: docs
title: Spacing
description: Responsive margin, padding, and gap utilities for all sides or a subset of sides.
tags: utilities
---

Assign responsive `margin` or `padding` values to an element, or to some of its sides, with shorthand classes. Classes are built from the `$spacers` Sass map, which runs from `.25rem` to `3rem`.


## Contents

{:toc}


## Notation

Spacing utilities that apply to all breakpoints, from `xs` to `xl`, have no breakpoint abbreviation, because they apply from `min-width: 0` up. The other breakpoints include an abbreviation.

The classes are named using the format `{property}{sides}-{size}` for `xs` and `{property}{sides}-{breakpoint}-{size}` for `sm`, `md`, `lg`, and `xl`.

Where *property* is one of:

* `m` - for classes that set `margin`
* `p` - for classes that set `padding`

Where *sides* is one of:

* `t` - for classes that set `margin-top` or `padding-top`
* `b` - for classes that set `margin-bottom` or `padding-bottom`
* `s` - (start) for classes that set `margin-left` or `padding-left` in left-to-right text
* `e` - (end) for classes that set `margin-right` or `padding-right` in left-to-right text
* `x` - for classes that set both `*-left` and `*-right`
* `y` - for classes that set both `*-top` and `*-bottom`
* blank - for classes that set a `margin` or `padding` on all 4 sides of the element

Where *size* is one of:

* `0` - for classes that remove the `margin` or `padding` by setting it to `0`
* `1` - (by default) for classes that set the `margin` or `padding` to `$spacer * .25` (`.25rem`)
* `2` - (by default) for classes that set the `margin` or `padding` to `$spacer * .5` (`.5rem`)
* `3` - (by default) for classes that set the `margin` or `padding` to `$spacer` (`1rem`)
* `4` - (by default) for classes that set the `margin` or `padding` to `$spacer * 1.5` (`1.5rem`)
* `5` - (by default) for classes that set the `margin` or `padding` to `$spacer * 3` (`3rem`)
* `auto` - for classes that set the `margin` to `auto`

Add sizes by adding entries to the `$spacers` Sass map.

v1's `l` and `r` sides are now `s` and `e`: `.ml-3` is `.ms-3`, and `.pr-2` is `.pe-2`. Bootstrap 5 also uses a single `$spacer` value in place of v1's `$spacer-x` and `$spacer-y`.


## Examples

Here are some representative examples of these classes:

{% highlight 'scss' %}
.mt-0 {
  margin-top: 0 !important;
}

.ms-1 {
  margin-left: ($spacer * .25) !important;
}

.px-2 {
  padding-left: ($spacer * .5) !important;
  padding-right: ($spacer * .5) !important;
}

.p-3 {
  padding: $spacer !important;
}
{% endhighlight %}


### Horizontal centering

Use `.mx-auto` to center fixed-width block-level content horizontally. The element needs `display: block` and a set `width`.

<div class="afd-example">
  <div class="mx-auto bg-body-tertiary p-2" style="width: 200px;">
    Centered element
  </div>
</div>

{% highlight 'html' %}
<div class="mx-auto" style="width: 200px;">
  Centered element
</div>
{% endhighlight %}


## Negative margins

Margins can also be negative. Add `n` before the size: `.mt-n1`, `.mx-n3`, `.ms-md-n2`. Negative margin classes exist for sizes `1` through `5`. Athena enables these; Bootstrap 5 turns them off by default.

{% highlight 'html' %}
<div class="mt-n3">...</div>
{% endhighlight %}


## Gap

In a grid or flex container, use `.gap-*` to set the space between children. It takes the same sizes as margin and padding and has responsive variations. `.row-gap-*` and `.column-gap-*` set one direction only.

{% example %}
<div class="d-grid gap-3">
  <div class="p-2 bg-body-tertiary border">Grid item 1</div>
  <div class="p-2 bg-body-tertiary border">Grid item 2</div>
  <div class="p-2 bg-body-tertiary border">Grid item 3</div>
</div>
{% endexample %}

For one-dimensional layouts, [stacks]({{ '/utilities/stacks' | url }}) combine flexbox and gap in a single class.
