---
layout: docs
title: Images
description: Documentation and examples for styling images with Athena.
tags: content
---

Opt your images into responsive behavior (so they never become larger than their parent elements) and add lightweight styles to them, all with classes.


## Contents

{:toc}


## Responsive images

Responsive behavior for images is opt-in, with the `.img-fluid` class. It applies `max-width: 100%;` and `height: auto;` so the image scales with its parent element.

<div class="afd-example">
  <img data-src="holder.js/100px250" class="img-fluid" alt="Generic responsive image">
</div>

{% highlight 'html' %}
<img src="..." class="img-fluid" alt="...">
{% endhighlight %}

`.img-fluid` scales an image down but doesn't reduce its file size. The UCF brand's guidance for web images is no more than 300KB and 1920px wide for hero images, and no more than 150KB and 1200px wide for inline images. Use `srcset` or a `<picture>` element to serve smaller files to smaller screens.


## Image thumbnails

Use `.img-thumbnail` to give an image a 1px border with a little padding. Like everything in Athena, thumbnails have square corners.

<div class="afd-example afd-example-images">
  <img data-src="holder.js/200x200" class="img-thumbnail" alt="A generic square placeholder image with a thin border around it">
</div>

{% highlight 'html' %}
<img src="..." class="img-thumbnail" alt="...">
{% endhighlight %}

Athena's border radius is `0` throughout, so Bootstrap's `.rounded` classes have no visible effect, and `.rounded-circle` and `.rounded-pill` are not included. Use the [border utilities]({{ '/utilities/borders' | url }}) for other border styles.


## Aligning images

Align images with the [float utilities]({{ '/utilities/float' | url }}) or [text alignment utilities]({{ '/utilities/typography' | url }}#text-alignment). Center block-level images with [the `.mx-auto` margin utility]({{ '/utilities/spacing' | url }}#horizontal-centering).

<div class="afd-example afd-example-images">
  <img data-src="holder.js/200x200" class="float-start" alt="A generic square placeholder image">
  <img data-src="holder.js/200x200" class="float-end" alt="A generic square placeholder image">
</div>

{% highlight 'html' %}
<img src="..." class="float-start" alt="...">
<img src="..." class="float-end" alt="...">
{% endhighlight %}

<div class="afd-example afd-example-images">
  <img data-src="holder.js/200x200" class="mx-auto d-block" alt="A generic square placeholder image">
</div>

{% highlight 'html' %}
<img src="..." class="mx-auto d-block" alt="...">
{% endhighlight %}

<div class="afd-example afd-example-images">
  <div class="text-center">
    <img data-src="holder.js/200x200" alt="A generic square placeholder image">
  </div>
</div>

{% highlight 'html' %}
<div class="text-center">
  <img src="..." alt="...">
</div>
{% endhighlight %}


## Picture elements

If you use the `<picture>` element to specify multiple `<source>` elements for an `<img>`, add the `.img-*` classes to the `<img>`, not to the `<picture>` tag.

{% highlight 'html' %}
<picture>
  <source srcset="...">
  <img src="..." class="img-fluid img-thumbnail" alt="...">
</picture>
{% endhighlight %}
