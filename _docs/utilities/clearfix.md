---
layout: docs
title: Clearfix
description: Clear floated content inside a container with the clearfix helper.
tags: utilities
---

Clear `float`s by adding `.clearfix` **to the parent element**. It's also available as a mixin.

{% highlight 'html' %}
<div class="clearfix">...</div>
{% endhighlight %}

{% highlight 'scss' %}
// Mixin itself
@mixin clearfix() {
  &::after {
    display: block;
    clear: both;
    content: "";
  }
}

// Usage as a mixin
.element {
  @include clearfix;
}
{% endhighlight %}

Without the clearfix in this example, the wrapping `<div>` wouldn't extend around the buttons, which would break the layout.

{% example %}
<div class="bg-info clearfix">
  <button type="button" class="btn btn-secondary float-start">Button floated start</button>
  <button type="button" class="btn btn-secondary float-end">Button floated end</button>
</div>
{% endexample %}

For most new layouts, [flexbox utilities]({{ '/utilities/flexbox' | url }}) are a simpler choice than floats.
