---
layout: docs
title: Dividers
description: Documentation and examples for customizing dividers in Athena.
tags: content
---

Athena provides classes for styling `<hr>` elements with alternate thicknesses, colors, and orientation. These are Athena's own classes; Bootstrap 5 does not include them.

A plain `<hr>` is a 1px top border in the current text color at 10% opacity, so it adapts to light and dark sections. (Bootstrap's default is 25%.)


## Contents

{:toc}


## Thickness

Change the weight of a divider with `.hr-2` (3px) or `.hr-3` (5px). These values come from the `$border-width-thicker` and `$border-width-thickest` Sass variables.

{% example %}
<hr>
<hr class="hr-2">
<hr class="hr-3">
{% endexample %}


## Color

Use `.hr-black`, `.hr-white`, or `.hr-primary` (Bold Gold) to change the color of a divider. These classes also set the divider to full opacity, so the color reads as set.

Use `.hr-white` only on a dark background, and `.hr-primary` where a gold rule is decorative; a gold line on white has low contrast and shouldn't be the only thing separating content.

{% example %}
<hr class="hr-black">
<hr class="hr-primary hr-2">
<div class="bg-secondary p-3">
  <hr class="hr-white">
</div>
{% endexample %}


## Vertical orientation

Make a divider vertical with `.hr-vertical`. Vertical dividers are best used within columns (or some other block-level parent element) to help define how tall the divider should be.

{% example %}
<div class="row">
  <div class="col">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla viverra felis vel nisl aliquet vehicula. Curabitur suscipit neque risus, id semper purus elementum nec. Proin commodo gravida lectus ac tincidunt. Vestibulum eleifend, lectus in ornare elementum, purus nisl tincidunt ligula, congue sodales neque felis at nisi. Sed elementum ut purus vel egestas. Nunc eget ultricies arcu. Nam eget elit id ligula euismod imperdiet. Fusce faucibus lectus quis tincidunt sagittis. Integer volutpat interdum libero, non bibendum ante rhoncus non.
  </div>
  <div class="col-auto">
    <hr class="hr-vertical">
  </div>
  <div class="col">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla viverra felis vel nisl aliquet vehicula. Curabitur suscipit neque risus, id semper purus elementum nec. Proin commodo gravida lectus ac tincidunt.
  </div>
</div>
{% endexample %}

Vertical dividers take the same color and thickness classes as horizontal ones.

{% example %}
<div class="row">
  <div class="col">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
  </div>
  <div class="col-auto">
    <hr class="hr-vertical hr-black">
  </div>
  <div class="col">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
  </div>
  <div class="col-auto">
    <hr class="hr-vertical hr-primary">
  </div>
  <div class="col">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
  </div>
</div>
{% endexample %}

Vertical dividers can also be used with flex, height, and margin utility classes for advanced positioning adjustments:

{% example %}
<div class="row">
  <div class="col-3">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla viverra felis vel nisl aliquet vehicula. Curabitur suscipit neque risus, id semper purus elementum nec. Proin commodo gravida lectus ac tincidunt.
  </div>
  <div class="col-auto d-flex align-items-center">
    <hr class="hr-vertical h-75">
  </div>
  <div class="col-2">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
  </div>
  <div class="col-2">
    <hr class="hr-vertical mx-auto">
  </div>
  <div class="col-3">
   Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla viverra felis vel nisl aliquet vehicula. Curabitur suscipit neque risus, id semper purus elementum nec. Proin commodo gravida lectus ac tincidunt.
  </div>
</div>
{% endexample %}

### Responsive orientation

A divider can switch between horizontal and vertical with responsive classes:

{% example %}
<div class="row">
  <div class="col-12 col-lg">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla viverra felis vel nisl aliquet vehicula. Curabitur suscipit neque risus, id semper purus elementum nec. Proin commodo gravida lectus ac tincidunt.
  </div>
  <div class="col-12 col-lg-auto">
    <hr class="hr-lg-vertical">
  </div>
  <div class="col-12 col-lg">
   Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla viverra felis vel nisl aliquet vehicula. Curabitur suscipit neque risus, id semper purus elementum nec. Proin commodo gravida lectus ac tincidunt.
  </div>
</div>
{% endexample %}

Use `.hr-horizontal` and its responsive variants to reset a vertical divider to horizontal:

{% example %}
<div class="row">
  <div class="col col-lg-12">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla viverra felis vel nisl aliquet vehicula. Curabitur suscipit neque risus, id semper purus elementum nec. Proin commodo gravida lectus ac tincidunt.
  </div>
  <div class="col-auto col-lg-12">
    <hr class="hr-vertical hr-lg-horizontal">
  </div>
  <div class="col col-lg-12">
   Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla viverra felis vel nisl aliquet vehicula. Curabitur suscipit neque risus, id semper purus elementum nec. Proin commodo gravida lectus ac tincidunt.
  </div>
</div>
{% endexample %}

The available classes are:

| Vertical | Horizontal |
| --- | --- |
| `.hr-vertical` | `.hr-horizontal` |
| `.hr-sm-vertical` | `.hr-sm-horizontal` |
| `.hr-md-vertical` | `.hr-md-horizontal` |
| `.hr-lg-vertical` | `.hr-lg-horizontal` |
| `.hr-xl-vertical` | `.hr-xl-horizontal` |


## Vertical rule

Bootstrap 5 also includes `.vr`, a vertical rule for inline and flex layouts. Unlike `.hr-vertical`, it's a `<div>` rather than an `<hr>`, and it stretches to the height of its flex parent. It works well between items in a `.hstack` or other horizontal flex layout. It's 1px wide and doesn't take Athena's thickness or color classes.

{% example %}
<div class="hstack gap-3">
  <div>First item</div>
  <div class="vr"></div>
  <div>Second item</div>
  <div class="vr"></div>
  <div>Third item</div>
</div>
{% endexample %}

Use `.hr-vertical` when you need a divider between grid columns or one that switches orientation at a breakpoint. Use `.vr` for a quick separator between inline items.
