---
layout: docs
title: Sizing
description: Responsive width, height, max-width, and max-height utilities, plus viewport sizing.
tags: utilities
---

Make an element as wide or as tall as its parent, or a fraction of it, with width and height utilities. `25%`, `50%`, `75%`, `100%`, and `auto` are included by default. Max-width and max-height utilities support `100%` and `none`.

**Athena makes all of these responsive.** Bootstrap 5's sizing classes apply at every screen size only. Athena adds a breakpoint form, `.w-{breakpoint}-{size}`, so you can set `.w-100 .w-md-50` for a full-width element that becomes half width on medium screens and up.

Width and height utilities come from the `$sizes` Sass map. Change it to generate different sizes.


## Contents

{:toc}


## Width

{% example %}
<div class="w-25 p-3 bg-body-tertiary">Width 25%</div>
<div class="w-50 p-3 bg-body-tertiary">Width 50%</div>
<div class="w-75 p-3 bg-body-tertiary">Width 75%</div>
<div class="w-100 p-3 bg-body-tertiary">Width 100%</div>
<div class="w-auto p-3 bg-body-tertiary">Width auto</div>
{% endexample %}

{% example %}
<div class="w-100 w-md-50 p-3 bg-body-tertiary">Full width, then 50% from md up</div>
{% endexample %}

Responsive width classes:

{% for bp in breakpoints %}
- `.w{{ bp.abbr }}-25`, `.w{{ bp.abbr }}-50`, `.w{{ bp.abbr }}-75`, `.w{{ bp.abbr }}-100`, `.w{{ bp.abbr }}-auto`{% endfor %}


## Height

{% example %}
<div class="bg-body-tertiary" style="height: 100px;">
  <div class="h-25 d-inline-block bg-primary" style="width: 120px;">Height 25%</div>
  <div class="h-50 d-inline-block bg-primary" style="width: 120px;">Height 50%</div>
  <div class="h-75 d-inline-block bg-primary" style="width: 120px;">Height 75%</div>
  <div class="h-100 d-inline-block bg-primary" style="width: 120px;">Height 100%</div>
  <div class="h-auto d-inline-block bg-primary" style="width: 120px;">Height auto</div>
</div>
{% endexample %}

Responsive height classes:

{% for bp in breakpoints %}
- `.h{{ bp.abbr }}-25`, `.h{{ bp.abbr }}-50`, `.h{{ bp.abbr }}-75`, `.h{{ bp.abbr }}-100`, `.h{{ bp.abbr }}-auto`{% endfor %}


## Max-width

{% example %}
<div class="bg-body-tertiary p-2">
  <div class="mw-100 bg-primary p-2" style="width: 2000px;">Max-width 100%</div>
</div>
{% endexample %}

Responsive max-width classes:

{% for bp in breakpoints %}
- `.mw{{ bp.abbr }}-100`, `.mw{{ bp.abbr }}-none`{% endfor %}

`.mw-none` is an Athena addition. Use it to undo a `max-width` at a breakpoint, for example `.mw-100 .mw-lg-none`.


## Max-height

{% example %}
<div class="bg-body-tertiary" style="height: 100px;">
  <div class="d-inline-block mh-100 bg-primary" style="width: 100px; height: 130px;">Max-height 100%</div>
  <div class="d-inline-block mh-none bg-primary" style="width: 100px; height: 130px;">Max-height none</div>
</div>
{% endexample %}

Responsive max-height classes:

{% for bp in breakpoints %}
- `.mh{{ bp.abbr }}-100`, `.mh{{ bp.abbr }}-none`{% endfor %}


## Relative to the viewport

Bootstrap 5 also sizes elements relative to the viewport. These classes aren't responsive.

{% highlight 'html' %}
<div class="min-vw-100">Min-width 100vw</div>
<div class="min-vh-100">Min-height 100vh</div>
<div class="vw-100">Width 100vw</div>
<div class="vh-100">Height 100vh</div>
{% endhighlight %}

`100vw` includes the width of the vertical scrollbar on most desktop browsers, so `.vw-100` can cause horizontal scrolling. Prefer `.w-100` where you can.
