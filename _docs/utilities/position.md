---
layout: docs
title: Position
description: Bootstrap 5's position, offset, and sticky utilities, plus Athena's responsive position classes.
tags: utilities
---

Position utilities place an element outside the normal document flow, or set the containing block for things like [stretched links]({{ '/utilities/stretched-links/' | url }}). Bootstrap 5 provides the basic `position` values and edge offsets. Athena adds responsive classes that combine position, offsets, and `z-index`, so an element can be positioned at one breakpoint and back in the normal flow at another.


## Contents

{:toc}


## Position values

Bootstrap's position classes set `position` only. They aren't responsive.

{% highlight 'html' %}
<div class="position-static">...</div>
<div class="position-relative">...</div>
<div class="position-absolute">...</div>
<div class="position-fixed">...</div>
<div class="position-sticky">...</div>
{% endhighlight %}


## Arrange elements

Place an element with the edge classes `.top-*`, `.bottom-*`, `.start-*`, and `.end-*`. Each takes `0`, `50`, or `100` (percent). `.start` and `.end` replace left and right.

{% example %}
<div class="position-relative bg-body-tertiary" style="height: 160px;">
  <div class="position-absolute top-0 start-0 bg-secondary p-2">Top start</div>
  <div class="position-absolute top-0 end-0 bg-secondary p-2">Top end</div>
  <div class="position-absolute bottom-0 start-0 bg-secondary p-2">Bottom start</div>
  <div class="position-absolute bottom-0 end-0 bg-secondary p-2">Bottom end</div>
</div>
{% endexample %}

### Center elements

`.translate-middle` shifts an element back by half its own width and height, which centers it on its offset point. `.translate-middle-x` and `.translate-middle-y` work in one direction.

{% example %}
<div class="position-relative bg-body-tertiary" style="height: 160px;">
  <div class="position-absolute top-50 start-50 translate-middle bg-primary p-2">Centered</div>
</div>
{% endexample %}


## Responsive position (Athena)

These Athena classes apply at their breakpoint and wider. Each also has an unprefixed form for all screen sizes, except where noted.

### Static

`.position-{breakpoint}-static` sets `position: static`. Offsets (`top`, `right`, `bottom`, `left`) and `z-index` set on the element stop having an effect.

{% for bp in breakpoints %}
- `.position{{ bp.abbr }}-static`{% endfor %}

### Relative

`.position-{breakpoint}-relative` sets `position: relative` and also resets offsets (`inset: auto`) and `z-index: auto`, so it can undo an absolute or fixed class from a smaller breakpoint.

The unprefixed `.position-relative` is Bootstrap's. It sets `position` only and doesn't reset offsets or `z-index`.

{% for bp in breakpoints %}
- `.position{{ bp.abbr }}-relative`{% endfor %}

### Absolute top and bottom

Place an element at the top or bottom of its [containing block]({{ '/utilities/stretched-links/' | url }}#identifying-the-containing-block), from edge to edge. Without a positioned ancestor, it's placed relative to the document. These classes set `z-index: auto`; adjust stacking with the [z-index utilities]({{ '/utilities/z-index' | url }}).

{% highlight 'html' %}
<div class="position-absolute-top">...</div>
<div class="position-absolute-bottom">...</div>
{% endhighlight %}

{% for bp in breakpoints %}
- `.position{{ bp.abbr }}-absolute-top`, `.position{{ bp.abbr }}-absolute-bottom`{% endfor %}

This example is absolute at `md` and wider and in the normal flow below that.

{% example %}
<div class="position-relative bg-body-tertiary" style="min-height: 120px;">
  <div class="position-md-absolute-bottom bg-secondary p-2">Absolute bottom from md up</div>
</div>
{% endexample %}

### Fixed top and bottom

Place an element at the top or bottom of the viewport, from edge to edge. Fixed elements cover page content, so you may need to add padding to the `<body>` or another element to make room.

`.fixed-{breakpoint}-top` and `.fixed-{breakpoint}-bottom` are aliases for the same rules, kept from v1.

{% highlight 'html' %}
<div class="position-fixed-top">...</div>
<div class="position-fixed-bottom">...</div>
{% endhighlight %}

{% for bp in breakpoints %}
- `.position{{ bp.abbr }}-fixed-top`, `.fixed{{ bp.abbr }}-top`
- `.position{{ bp.abbr }}-fixed-bottom`, `.fixed{{ bp.abbr }}-bottom`{% endfor %}


## Sticky top

`.sticky-top` keeps an element at the top of the viewport once you scroll past it. `.sticky-bottom` does the same at the bottom. Both have responsive forms, such as `.sticky-md-top`.

{% highlight 'html' %}
<div class="sticky-top">...</div>
<div class="sticky-lg-top">...</div>
<div class="sticky-bottom">...</div>
{% endhighlight %}

v1's `.position-sticky-top` is now `.sticky-top`. Every supported browser handles `position: sticky` natively, so v1's Stickyfill polyfill and `stickyTop` jQuery plugin are removed. Elements added after page load need no setup.

A sticky element sticks only within its parent, and an ancestor with `overflow: hidden` stops it from sticking. Don't combine sticky classes with Athena's other position classes on the same element.

For a full-width bar that should stay in view, use `.sticky-top` before reaching for a fixed class. It doesn't cover content until the user scrolls.
