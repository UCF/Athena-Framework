---
layout: docs
title: Close button
description: A generic close button for dismissing content like modals, alerts, offcanvas panels, and toasts.
tags: utilities
---

Use `.btn-close` for dismissing content like [modals]({{ '/components/modal' | url }}) and [alerts]({{ '/components/alerts' | url }}). The "X" is an SVG background image, so the button has no visible text. **Always give it an accessible name**, such as `aria-label="Close"`.

{% example %}
<button type="button" class="btn-close" aria-label="Close"></button>
{% endexample %}

v1's `.close` button, with its `&times;` character inside a `<span>`, is replaced by `.btn-close`. Inside a component, add `data-bs-dismiss` (for example, `data-bs-dismiss="alert"`) to make it close that component.


## Disabled state

Disabled close buttons are dimmed and ignore pointer events.

{% example %}
<button type="button" class="btn-close" disabled aria-label="Close"></button>
{% endexample %}


## Dark variant

Inside a `data-bs-theme="dark"` section, the close button turns white automatically.

{% example %}
<div class="bg-body p-3" data-bs-theme="dark">
  <button type="button" class="btn-close" aria-label="Close"></button>
  <button type="button" class="btn-close" disabled aria-label="Close"></button>
</div>
{% endexample %}

`.btn-close-white` still works but is deprecated in Bootstrap 5.3. Use `data-bs-theme="dark"` instead. v1 relied on `.text-inverse` for this, which is retired.
