---
layout: docs
title: Ratios
description: Keep videos, maps, and other embeds at a fixed aspect ratio with Bootstrap 5's ratio helper.
tags: utilities
---

Use the ratio helper to keep an embed, such as a YouTube `<iframe>`, at a fixed aspect ratio as its parent changes width. It replaces v1's `.embed-responsive` classes.

The helper sizes any direct child, so you don't need a class on the `<iframe>`, `<video>`, or other embedded element.


## Example

Wrap the embed in a parent element with `.ratio` and an aspect ratio class. Give every `<iframe>` a `title` that describes its content.

{% example %}
<div class="ratio ratio-16x9">
  <iframe src="https://www.youtube.com/embed/zpOULjyy-n8?rel=0" title="YouTube video" allowfullscreen></iframe>
</div>
{% endexample %}


## Aspect ratios

Four aspect ratio classes are included.

{% highlight 'html' %}
<div class="ratio ratio-1x1">
  <iframe src="..." title="..."></iframe>
</div>
<div class="ratio ratio-4x3">
  <iframe src="..." title="..."></iframe>
</div>
<div class="ratio ratio-16x9">
  <iframe src="..." title="..."></iframe>
</div>
<div class="ratio ratio-21x9">
  <iframe src="..." title="..."></iframe>
</div>
{% endhighlight %}

v1's `.embed-responsive-21by9`, `-16by9`, `-4by3`, and `-1by1` map to `.ratio-21x9`, `.ratio-16x9`, `.ratio-4x3`, and `.ratio-1x1`. `.embed-responsive-item` is no longer needed.


## Custom ratios

Each ratio class sets the `--bs-aspect-ratio` custom property. Set it inline for any other ratio, as a percentage of height to width.

{% example %}
<div class="ratio bg-body-tertiary" style="--bs-aspect-ratio: 50%;">
  <div class="p-3">2x1</div>
</div>
{% endexample %}

To add ratio classes, extend the `$aspect-ratios` Sass map.
