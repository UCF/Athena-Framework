---
layout: docs
title: Borders
description: Add, remove, color, and size borders with Bootstrap 5's border utilities. Athena keeps every corner square.
tags: utilities
---

Use border utilities to style an element's `border`. They work on images, buttons, and most other elements.


## Contents

{:toc}


## Border

### Additive

Add a border to all sides or to one side.

{% example %}
<span class="d-inline-block bg-body-tertiary p-5 m-1 border"></span>
<span class="d-inline-block bg-body-tertiary p-5 m-1 border-top"></span>
<span class="d-inline-block bg-body-tertiary p-5 m-1 border-end"></span>
<span class="d-inline-block bg-body-tertiary p-5 m-1 border-bottom"></span>
<span class="d-inline-block bg-body-tertiary p-5 m-1 border-start"></span>
{% endexample %}

### Subtractive

Remove all borders or the border on one side.

<div class="afd-example-border-utils">
{% example %}
<span class="border-0"></span>
<span class="border-top-0"></span>
<span class="border-end-0"></span>
<span class="border-bottom-0"></span>
<span class="border-start-0"></span>
{% endexample %}
</div>

v1's `-left` and `-right` classes are now `-start` and `-end`.


## Color

Set the border color with `.border-{color}`, using any [theme color]({{ '/utilities/colors' | url }}#theme-colors). `.border-{color}-subtle`, `.border-black`, and `.border-white` are also available.

<div class="afd-example-border-utils">
{% example %}
<span class="border-primary"></span>
<span class="border-secondary"></span>
<span class="border-default"></span>
<span class="border-success"></span>
<span class="border-info"></span>
<span class="border-warning"></span>
<span class="border-danger"></span>
<span class="border-light"></span>
<span class="border-dark"></span>
{% endexample %}
</div>

The functional colors and Bold Gold are light. Borders that identify a form control or another component need 3:1 contrast with their surroundings, which these colors don't meet on white.

Change border opacity with `.border-opacity-{10,25,50,75}`.


## Width

Set the border width with `.border-1` through `.border-5`.

<div class="afd-example-border-utils">
{% example %}
<span class="border-1"></span>
<span class="border-2"></span>
<span class="border-3"></span>
<span class="border-4"></span>
<span class="border-5"></span>
{% endexample %}
</div>


## Border radius

The 2026 brand uses square corners, so Athena sets every radius to `0`. Bootstrap's `.rounded-*` classes still exist and do nothing visible unless you change the radius variables. Athena removes `.rounded-circle` and `.rounded-pill`.

`.rounded-0` is still useful for removing a radius you've set in your own CSS.

{% highlight 'html' %}
<img src="..." class="rounded-0" alt="...">
{% endhighlight %}

To shape something as a circle, such as a profile photo, write that in your own CSS. See the [migration guide]({{ '/migration' | url }}) for the retired classes.
