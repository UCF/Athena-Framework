---
layout: docs
title: Visually hidden content
description: Hide content visually while keeping it available to screen readers.
tags: utilities
---

## Visually hidden content

Hide an element visually while keeping it available to **screen readers** with `.visually-hidden`. It replaces v1's `.sr-only`.

Use it to add context to anything that relies on color, icons, position, or other visual cues to convey meaning.

{% example %}
<a class="btn btn-primary" href="#">
  Profile <span class="badge text-bg-secondary">4</span><span class="visually-hidden"> notifications</span>
</a>
{% endexample %}


## Keyboard-focusable content

Use `.visually-hidden-focusable` to hide an element until it receives keyboard focus. It replaces v1's `.sr-only.sr-only-focusable` pair and is used on its own, not with `.visually-hidden`.

{% highlight 'html' %}
<a class="visually-hidden-focusable" href="#content">Skip to main content</a>
{% endhighlight %}

Both are also available as mixins.

{% highlight 'scss' %}
.skip-navigation {
  @include visually-hidden-focusable();
}
{% endhighlight %}

Every page should start with a skip link like the one above. Use `.visually-hidden` for context that only sighted users would otherwise get.
