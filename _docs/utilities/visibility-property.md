---
layout: docs
title: Visibility property
description: Show or hide an element without changing its display with the .visible and .invisible utilities.
tags: utilities
---

`.visible` and `.invisible` set an element's `visibility` without changing its `display`. An invisible element still takes up space in the layout. It's also hidden from screen readers.

{% highlight 'html' %}
<div class="visible">...</div>
<div class="invisible">...</div>
{% endhighlight %}

{% highlight 'scss' %}
// Classes
.visible {
  visibility: visible !important;
}
.invisible {
  visibility: hidden !important;
}
{% endhighlight %}

Bootstrap 5 removed the `invisible` mixin. Set `visibility` directly in your own CSS.


## Hiding by breakpoint

v1's `.hidden-{breakpoint}-up` and `.hidden-{breakpoint}-down` classes are replaced by the [display utilities]({{ '/utilities/display-property' | url }}#hiding-elements). For example, `.hidden-md-up` is now `.d-md-none`, and `.hidden-sm-down` is now `.d-none .d-md-block`.

To hide content from sighted users but keep it for screen readers, use [`.visually-hidden`]({{ '/utilities/screenreaders' | url }}) instead.
