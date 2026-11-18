---
layout: docs
title: Typography
description: Utilities for text alignment, wrapping, transforms, decoration, weight, font family, size, letter spacing, and line height.
tags: utilities
---

The following utilities add styles to text. Most come from Bootstrap 5. Athena adds font family, responsive font size, letter spacing, line height, `.text-transform-none`, `.text-underline`, and `.fw-black`.


## Contents

{:toc}


## Text alignment

Realign text with text alignment classes. Responsive classes use the same breakpoints as the grid.

{% example %}
<p class="text-start">Start aligned text on all viewport sizes.</p>
<p class="text-center">Center aligned text on all viewport sizes.</p>
<p class="text-end">End aligned text on all viewport sizes.</p>

<p class="text-sm-start">Start aligned text on viewports sized SM (small) or wider.</p>
<p class="text-md-start">Start aligned text on viewports sized MD (medium) or wider.</p>
<p class="text-lg-start">Start aligned text on viewports sized LG (large) or wider.</p>
<p class="text-xl-start">Start aligned text on viewports sized XL (extra large) or wider.</p>
{% endexample %}

v1's `.text-left` and `.text-right` are now `.text-start` and `.text-end`. `.text-justify` was removed in Bootstrap 5. Justified text is harder to read, so we don't add it back.


## Text wrapping and overflow

Wrap text with `.text-wrap`, or prevent wrapping with `.text-nowrap`.

{% example %}
<div class="bg-body-tertiary p-2" style="width: 8rem;">
  <span class="text-nowrap">This text doesn't wrap.</span>
</div>
{% endexample %}

Use `.text-break` to break long words and URLs so they don't overflow their container.

{% example %}
<p class="text-break">https://www.ucf.edu/a-very-long-address-that-would-otherwise-break-the-layout-on-a-phone</p>
{% endexample %}


## Text transform

Transform text with capitalization classes. Athena adds `.text-transform-none` to reset a transform set elsewhere.

{% example %}
<p class="text-lowercase">Lowercased text.</p>
<p class="text-uppercase">Uppercased text.</p>
<p class="text-capitalize">CapiTaliZed text.</p>
<p class="text-uppercase"><span class="text-transform-none">Reset transform text.</span></p>
{% endexample %}

`.text-capitalize` changes only the first letter of each word. Other letters keep their case.


## Text decoration

Force an underline with `.text-underline` (Athena) or `.text-decoration-underline` (Bootstrap). Remove one with `.text-decoration-none`. `.text-decoration-line-through` strikes text through.

These classes help with links that wrap several block-level elements, where a [stretched link]({{ '/utilities/stretched-links' | url }}) won't work.

{% callout 'warning' %}
### Non-clickable content shouldn't be underlined
**Don't underline content unless it's inside a link or another element that looks clickable.** Athena underlines links by default so they stand out from the surrounding text. If other text is underlined too, users can't tell links apart. Use [semantic inline text elements]({{ '/content/typography' | url }}#inline-text-elements) like `<strong>` or `<em>` for emphasis.
{% endcallout %}

{% callout 'danger' %}
### Inline links must have an underline!
Don't use `.text-decoration-none` on links inside paragraphs or otherwise surrounded by static text.
{% endcallout %}

{% example %}
<a href="#" class="link-body-emphasis text-decoration-none">
  <h3 class="text-underline">Article title</h3>
  <div>Ambitioni dedisse scripsisse iudicaretur. Cras mattis iudicium purus sit amet fermentum. Donec sed odio operae, eu vulputate felis rhoncus.</div>
</a>
{% endexample %}

See [link utilities]({{ '/utilities/link-utilities' | url }}) for underline color, opacity, and offset.


## Font weight and italics

Change the weight of text with `.fw-*`, or italicize it with `.fst-italic`. Athena adds `.fw-black` (800).

{% example %}
<p class="fw-black">Black weight text.</p>
<p class="fw-bold">Bold text.</p>
<p class="fw-semibold">Semibold text.</p>
<p class="fw-medium">Medium weight text.</p>
<p class="fw-normal">Normal weight text.</p>
<p class="fw-light">Light weight text.</p>
<p class="fst-italic">Italic text.</p>
<p class="fst-normal">Text with normal font style.</p>
{% endexample %}

`.fw-bolder` and `.fw-lighter` set weight relative to the parent element. v1's `.font-weight-*` classes are now `.fw-*`, and `.font-italic` is now `.fst-italic`.


## Font family

Change an element's font family with these classes. Headings use Oswald by default; `.font-sans-serif` on a heading switches it to Montserrat at a slightly reduced size (see [Montserrat headings]({{ '/content/typography' | url }}#montserrat-headings)).

{% example %}
<p class="font-sans-serif">Sans serif (Montserrat)</p>
<p class="font-condensed">Condensed (Oswald)</p>
<p class="font-monospace">Monospace (Roboto Mono)</p>
{% endexample %}

Montserrat is the body typeface. Oswald is for headings and display text; it's hard to read at length, so don't use `.font-condensed` on body copy. Roboto Mono is for code and figure captions.

`.font-serif` and `.font-slab-serif` are retired with the 2026 brand. See the [migration guide]({{ '/migration' | url }}).


## Font size

Besides [`.lead`]({{ '/content/typography' | url }}#lead) and [`.small`]({{ '/content/typography' | url }}#inline-text-elements), you can set font size with these Athena classes. Like body copy, they're smaller below the `md` breakpoint.

{% example %}
<p class="font-size-sm">Smaller text</p>
<p class="font-size-base">Standard text (matches the base body size)</p>
<p class="font-size-lg">Larger text</p>
{% endexample %}

Bootstrap's `.fs-1` through `.fs-6` are also available. They use the small-screen heading sizes and don't change at larger breakpoints.


## Letter spacing

Athena's letter spacing classes run from `.letter-spacing-0` (none) to `.letter-spacing-5` (`.2em`). Change the values with the `$letter-spacing` Sass map.

{% example %}
<p class="text-uppercase letter-spacing-0">Ambitioni dedisse scripsisse iudicaretur</p>
<p class="text-uppercase letter-spacing-1">Ambitioni dedisse scripsisse iudicaretur</p>
<p class="text-uppercase letter-spacing-2">Ambitioni dedisse scripsisse iudicaretur</p>
<p class="text-uppercase letter-spacing-3">Ambitioni dedisse scripsisse iudicaretur</p>
<p class="text-uppercase letter-spacing-4">Ambitioni dedisse scripsisse iudicaretur</p>
<p class="text-uppercase letter-spacing-5">Ambitioni dedisse scripsisse iudicaretur</p>
{% endexample %}


## Line height

Athena's line height classes run from `.line-height-0` (`0`) to `.line-height-6` (`1.65`). Change the values with the `$line-height` Sass map. Bootstrap's `.lh-1`, `.lh-sm`, `.lh-base`, and `.lh-lg` are also available.

{% callout 'info' %}
### Line height on inline text

[`line-height` behaves differently](https://developer.mozilla.org/en-US/docs/Web/CSS/line-height) on block and inline elements. If line height doesn't seem to apply to an inline element that spans several lines, such as a `<span>` or `<strong>`, add `.d-inline-block` or another display class.
{% endcallout %}

{% example %}
<p class="line-height-0">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam sollicitudin congue dictum. Fusce a turpis non libero euismod blandit. Cras porta ipsum vel massa faucibus pulvinar.
</p>
<p class="line-height-1">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam sollicitudin congue dictum. Fusce a turpis non libero euismod blandit. Cras porta ipsum vel massa faucibus pulvinar.
</p>
<p class="line-height-2">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam sollicitudin congue dictum. Fusce a turpis non libero euismod blandit. Cras porta ipsum vel massa faucibus pulvinar.
</p>
<p class="line-height-3">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam sollicitudin congue dictum. Fusce a turpis non libero euismod blandit. Cras porta ipsum vel massa faucibus pulvinar.
</p>
<p class="line-height-4">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam sollicitudin congue dictum. Fusce a turpis non libero euismod blandit. Cras porta ipsum vel massa faucibus pulvinar.
</p>
<p class="line-height-5">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam sollicitudin congue dictum. Fusce a turpis non libero euismod blandit. Cras porta ipsum vel massa faucibus pulvinar.
</p>
<p class="line-height-6">
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam sollicitudin congue dictum. Fusce a turpis non libero euismod blandit. Cras porta ipsum vel massa faucibus pulvinar.
</p>
{% endexample %}
