---
layout: docs
title: Display property
description: Change the display value of an element, by breakpoint and for print, with responsive display utilities.
tags: utilities
---

Change the value of the [`display` property](https://developer.mozilla.org/en-US/docs/Web/CSS/display) with responsive display utility classes. Only a subset of `display` values is supported. Combine classes as needed.


## Contents

{:toc}


## Notation

Display classes that apply to all [breakpoints]({{ '/layout/overview' | url }}#responsive-breakpoints), from `xs` to `xl`, have no breakpoint abbreviation, because they apply from `min-width: 0` up. The other breakpoints include an abbreviation.

Classes are named using the format:

* `.d-{value}` for `xs`
* `.d-{breakpoint}-{value}` for `sm`, `md`, `lg`, and `xl`

Where *value* is one of:

* `none`
* `inline`
* `inline-block`
* `block`
* `grid`
* `inline-grid`
* `table`
* `table-cell`
* `table-row`
* `flex`
* `inline-flex`

Each class applies at its breakpoint *and wider*. For example, `.d-lg-none` sets `display: none;` on both `lg` and `xl` screens. Athena has no `xxl` breakpoint.


## Examples

{% example %}
<div class="d-inline p-2 bg-primary">d-inline</div>
<div class="d-inline p-2 bg-secondary">d-inline</div>
{% endexample %}

{% example %}
<span class="d-block p-2 bg-primary">d-block</span>
<span class="d-block p-2 bg-secondary">d-block</span>
{% endexample %}


## Hiding elements

Use `.d-none` with a responsive `.d-*` class to show or hide an element by breakpoint. These replace v1's `.hidden-*-up` and `.hidden-*-down` classes.

To hide an element at a breakpoint and wider, add `.d-{breakpoint}-none`. To show it only at a breakpoint and wider, combine `.d-none` with `.d-{breakpoint}-block` (or another display value). To show it only within a range, combine both. For example, `.d-none .d-md-block .d-xl-none` shows an element on medium and large screens only.

Use these sparingly. Don't build separate versions of the same content for each screen size.

<table class="table table-bordered table-striped responsive-utilities">
  <thead>
    <tr>
      <th scope="col">Screen size</th>
      <th scope="col">Class</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Hidden on all</td><td><code>.d-none</code></td></tr>
    <tr><td>Hidden only on xs</td><td><code>.d-none .d-sm-block</code></td></tr>
    <tr><td>Hidden only on sm</td><td><code>.d-sm-none .d-md-block</code></td></tr>
    <tr><td>Hidden only on md</td><td><code>.d-md-none .d-lg-block</code></td></tr>
    <tr><td>Hidden only on lg</td><td><code>.d-lg-none .d-xl-block</code></td></tr>
    <tr><td>Hidden only on xl</td><td><code>.d-xl-none</code></td></tr>
    <tr><td>Visible on all</td><td><code>.d-block</code></td></tr>
    <tr><td>Visible only on xs</td><td><code>.d-block .d-sm-none</code></td></tr>
    <tr><td>Visible only on sm</td><td><code>.d-none .d-sm-block .d-md-none</code></td></tr>
    <tr><td>Visible only on md</td><td><code>.d-none .d-md-block .d-lg-none</code></td></tr>
    <tr><td>Visible only on lg</td><td><code>.d-none .d-lg-block .d-xl-none</code></td></tr>
    <tr><td>Visible only on xl</td><td><code>.d-none .d-xl-block</code></td></tr>
  </tbody>
</table>

To map v1 classes: `.hidden-{bp}-up` is `.d-{bp}-none`, and `.hidden-{bp}-down` is `.d-none` plus `.d-{next bp}-block`. For example, `.hidden-sm-down` is `.d-none .d-md-block`.

### Test cases

Resize your browser or load the page on different devices to test these classes. Green checkmarks show what's visible at your current viewport.

<div class="row responsive-utilities-test visible-on">
  <div class="col-6 col-sm-3">
    <span class="d-sm-none visible">&#10004; Visible on extra small</span>
    <span class="d-none d-sm-block not-visible">Extra small</span>
  </div>
  <div class="col-6 col-sm-3">
    <span class="d-md-none visible">&#10004; Visible on small or narrower</span>
    <span class="d-none d-md-block not-visible">Small or narrower</span>
  </div>
  <div class="col-6 col-sm-3">
    <span class="d-lg-none visible">&#10004; Visible on medium or narrower</span>
    <span class="d-none d-lg-block not-visible">Medium or narrower</span>
  </div>
  <div class="col-6 col-sm-3">
    <span class="d-xl-none visible">&#10004; Visible on large or narrower</span>
    <span class="d-none d-xl-block not-visible">Large or narrower</span>
  </div>
</div>

<hr>

<div class="row responsive-utilities-test visible-on">
  <div class="col-6 col-sm-3">
    <span class="d-none d-sm-block visible">&#10004; Visible on small or wider</span>
    <span class="d-sm-none not-visible">Small or wider</span>
  </div>
  <div class="col-6 col-sm-3">
    <span class="d-none d-md-block visible">&#10004; Visible on medium or wider</span>
    <span class="d-md-none not-visible">Medium or wider</span>
  </div>
  <div class="col-6 col-sm-3">
    <span class="d-none d-lg-block visible">&#10004; Visible on large or wider</span>
    <span class="d-lg-none not-visible">Large or wider</span>
  </div>
  <div class="col-6 col-sm-3">
    <span class="d-none d-xl-block visible">&#10004; Visible on extra large</span>
    <span class="d-xl-none not-visible">Extra large</span>
  </div>
</div>


## Display in print

Change an element's `display` when printing with `.d-print-{value}`. The values are the same as above. These replace v1's `.visible-print-*` and `.hidden-print` classes.

{% example %}
<div class="d-print-none">Screen only (hidden when printed)</div>
<div class="d-none d-print-block">Print only (hidden on screen)</div>
<div class="d-none d-lg-block d-print-block">Hidden up to large on screen, but always shown when printed</div>
{% endexample %}

<table class="table table-bordered">
  <thead>
    <tr><th scope="col">v1 class</th><th scope="col">v2 class</th></tr>
  </thead>
  <tbody>
    <tr><td><code>.hidden-print</code></td><td><code>.d-print-none</code></td></tr>
    <tr><td><code>.visible-print-block</code></td><td><code>.d-none .d-print-block</code></td></tr>
    <tr><td><code>.visible-print-inline</code></td><td><code>.d-none .d-print-inline</code></td></tr>
    <tr><td><code>.visible-print-inline-block</code></td><td><code>.d-none .d-print-inline-block</code></td></tr>
  </tbody>
</table>

To hide something visually but keep it for screen readers, use [`.visually-hidden`]({{ '/utilities/screenreaders' | url }}), not `.d-none`.
