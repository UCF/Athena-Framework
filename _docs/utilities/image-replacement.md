---
layout: docs
title: Image replacement
description: Replace text with an image in a way that screen readers can still read.
tags: utilities
---

v1's `.text-hide` class and mixin were removed in Bootstrap 5, and Athena doesn't add them back. The technique hid text with a zero font size and a transparent color, which caused problems for some assistive technology and for users who override page colors.

Use a real image with `alt` text when the image carries the meaning:

{% highlight 'html' %}
<h1>
  <img src="logo.svg" alt="UCF College of Sciences">
</h1>
{% endhighlight %}

For a background image, put the text in a [`.visually-hidden`]({{ '/utilities/screenreaders' | url }}) element so screen readers still announce it:

{% highlight 'html' %}
<h1 class="custom-heading-with-background">
  <span class="visually-hidden">UCF College of Sciences</span>
</h1>
{% endhighlight %}

Background images don't show when users turn on Windows High Contrast or forced colors, so an `<img>` with `alt` text is the better choice for logos and other meaningful images. See the [migration guide]({{ '/migration' | url }}) for other removed classes.
