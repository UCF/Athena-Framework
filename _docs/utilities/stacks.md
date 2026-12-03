---
layout: docs
title: Stacks
description: Shorthand flexbox helpers for vertical and horizontal layouts, plus the vertical rule.
tags: utilities
---

Stacks are shorthand for common flexbox layouts. `.vstack` stacks items vertically, and `.hstack` lines them up horizontally. Pair either one with a [gap utility]({{ '/utilities/spacing' | url }}#gap) to space the items. Stacks are new in Bootstrap 5 and weren't in Athena v1.


## Vertical

`.vstack` creates a vertical layout. Items are full width by default.

{% example %}
<div class="vstack gap-3">
  <div class="p-2 bg-body-tertiary border">First item</div>
  <div class="p-2 bg-body-tertiary border">Second item</div>
  <div class="p-2 bg-body-tertiary border">Third item</div>
</div>
{% endexample %}

Use it to stack buttons and other elements.

{% example %}
<div class="vstack gap-2 col-md-5 mx-auto">
  <button type="button" class="btn btn-primary">Save changes</button>
  <button type="button" class="btn btn-outline-secondary">Cancel</button>
</div>
{% endexample %}


## Horizontal

`.hstack` creates a horizontal layout. Items are vertically centered and only as wide as they need to be.

{% example %}
<div class="hstack gap-3">
  <div class="p-2 bg-body-tertiary border">First item</div>
  <div class="p-2 bg-body-tertiary border">Second item</div>
  <div class="p-2 bg-body-tertiary border">Third item</div>
</div>
{% endexample %}

Use `.ms-auto` on an item to push it and the items after it to the end.

{% example %}
<div class="hstack gap-3">
  <div class="p-2 bg-body-tertiary border">First item</div>
  <div class="p-2 ms-auto bg-body-tertiary border">Second item</div>
  <div class="p-2 bg-body-tertiary border">Third item</div>
</div>
{% endexample %}


## Vertical rules

`.vr` draws a vertical divider, like a vertical `<hr>`. It's 1px wide, at least `1em` tall, and stretches to the height of its flex container. It uses `currentcolor` at 10% opacity.

{% example %}
<div class="hstack gap-3">
  <div class="p-2">First item</div>
  <div class="vr"></div>
  <div class="p-2">Second item</div>
  <div class="vr"></div>
  <div class="p-2">Third item</div>
</div>
{% endexample %}

The `.vr` element is decorative and has no meaning for screen readers. For a divider that separates sections of content, use an `<hr>` with Athena's `.hr-{breakpoint}-vertical` classes, described in [content typography]({{ '/content/typography' | url }}).

For layouts that need wrapping, alignment, or ordering, use the full [flexbox utilities]({{ '/utilities/flexbox' | url }}).
