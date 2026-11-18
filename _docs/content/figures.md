---
layout: docs
title: Figures
description: Documentation and examples for displaying related images and text with the figure component in Athena.
tags: content
---

When you need to display a piece of content, like an image with an optional caption, consider using a `<figure>`.

Use the `.figure`, `.figure-img`, and `.figure-caption` classes for baseline styles on the HTML `<figure>` and `<figcaption>` elements. Images in figures have no explicit size, so add `.img-fluid` to your `<img>` to make it responsive.

Athena sets every `<figcaption>` and `.figure-caption` in Roboto Mono. The brand reserves Roboto Mono for figure notes and very short captions, so keep captions brief: a credit, a date, or a one-line description. Longer explanatory text belongs in the body copy.

{% example %}
<figure class="figure">
  <img data-src="holder.js/400x300" class="figure-img img-fluid" alt="A generic placeholder image in a figure.">
  <figcaption class="figure-caption">A caption for the above image.</figcaption>
</figure>
{% endexample %}

Align the caption with the [text alignment utilities]({{ '/utilities/typography' | url }}#text-alignment).

{% example %}
<figure class="figure">
  <img data-src="holder.js/400x300" class="figure-img img-fluid" alt="A generic placeholder image in a figure.">
  <figcaption class="figure-caption text-end">A caption for the above image.</figcaption>
</figure>
{% endexample %}
