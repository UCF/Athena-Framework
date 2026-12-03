---
layout: docs
title: Float
description: Toggle floats on any element, across any breakpoint, with responsive float utilities.
tags: utilities
---

Toggle floats on any element, across any breakpoint, with responsive float utilities.


## Contents

{:toc}


## Overview

These classes float an element to the start or end of its container, or turn floating off, using the [CSS float property](https://developer.mozilla.org/en-US/docs/Web/CSS/float). They include `!important` to avoid specificity issues and use the same breakpoints as the grid. Floats have no effect on flex items.

v1's `.float-left` and `.float-right` are now `.float-start` and `.float-end`.


## Classes

{% example %}
<div class="float-start">Float start on all viewport sizes</div><br>
<div class="float-end">Float end on all viewport sizes</div><br>
<div class="float-none">Don't float on all viewport sizes</div>
{% endexample %}


## Responsive floats

Each `float` value also has responsive variations.

{% example %}
<div class="float-sm-end">Float end on viewports sized SM (small) or wider</div><br>
<div class="float-md-end">Float end on viewports sized MD (medium) or wider</div><br>
<div class="float-lg-end">Float end on viewports sized LG (large) or wider</div><br>
<div class="float-xl-end">Float end on viewports sized XL (extra large) or wider</div>
{% endexample %}

All available float classes:

{% for bp in breakpoints %}
- `.float{{ bp.abbr }}-start`
- `.float{{ bp.abbr }}-end`
- `.float{{ bp.abbr }}-none`{% endfor %}

Bootstrap 5 removed the `float-left`, `float-right`, and `float-none` mixins. Set `float` directly in your own CSS. Use [clearfix]({{ '/utilities/clearfix' | url }}) on the parent of floated elements.
