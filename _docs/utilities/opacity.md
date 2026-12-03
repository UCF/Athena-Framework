---
layout: docs
title: Opacity
description: Set the opacity of an element and its contents with Bootstrap 5's opacity utilities.
tags: utilities
---

Set the [`opacity`](https://developer.mozilla.org/en-US/docs/Web/CSS/opacity) of an element with `.opacity-{value}`. The values are `100`, `75`, `50`, `25`, and `0`.

{% example %}
<div class="opacity-100 bg-primary p-2 mb-2">100%</div>
<div class="opacity-75 bg-primary p-2 mb-2">75%</div>
<div class="opacity-50 bg-primary p-2 mb-2">50%</div>
<div class="opacity-25 bg-primary p-2 mb-2">25%</div>
<div class="opacity-0 bg-primary p-2">0%</div>
{% endexample %}

`opacity` applies to the whole element, including its text, so the text's contrast drops along with the background. To make only a background transparent, use Athena's [transparent background variants]({{ '/utilities/colors' | url }}#transparent-variants) (`.bg-{color}-t-{1,2,3}`) or Bootstrap's `.bg-opacity-*` classes. For text, use `.text-opacity-*`.

`.opacity-0` hides an element visually but leaves it in the layout and available to screen readers and keyboard focus. To hide something completely, use [`.d-none`]({{ '/utilities/display-property' | url }}#hiding-elements) or [`.invisible`]({{ '/utilities/visibility-property' | url }}).
