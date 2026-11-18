---
layout: docs
title: Pointer events
description: Turn pointer interaction on or off for an element with the .pe-none and .pe-auto utilities.
tags: utilities
---

Bootstrap's `.pe-none` and `.pe-auto` classes set the [`pointer-events`](https://developer.mozilla.org/en-US/docs/Web/CSS/pointer-events) property. They replace v1's `.pointer-events-none` and `.pointer-events-auto`.

Turning off pointer events is useful with [media backgrounds]({{ '/utilities/media-backgrounds' | url }}) and some [hover state]({{ '/utilities/states' | url }}) setups, where an overlay would otherwise block clicks on the element under it.

{% example %}
<p><a href="#" class="pe-none" tabindex="-1" aria-disabled="true">This link</a> can't be clicked.</p>
<p><a href="#">This link</a> can be clicked (default behavior).</p>
<p class="pe-none"><a href="#" tabindex="-1" aria-disabled="true">This link</a> can't be clicked because its parent has <code>pointer-events: none</code>. <span class="pe-auto"><a href="#">This link</a> can, because its own parent resets the value with <code>.pe-auto</code>.</span></p>
{% endexample %}

`.pe-none` stops mouse and touch interaction only. A keyboard user can still tab to the element and activate it. To fully disable a link, also add `tabindex="-1"` and `aria-disabled="true"`, as above, or use a disabled `<button>`.
