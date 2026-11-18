---
layout: docs
title: Media Backgrounds
description: Place a responsive image or muted video behind a container's content with Athena's media backgrounds.
tags: utilities
---

Media backgrounds place a large image or video behind a container's content. They behave like an image set with `background-image`, but they can use `srcset` and `<picture>` `<source>` elements to serve the right image size for each screen. For videos, they give a consistent, responsive way to scale and position the video. Media backgrounds are an Athena feature.


## Contents

{:toc}


## How it works

- Media backgrounds need a parent element with `.media-background-container` and one or more children with `.media-background`.
- The parent can be any element that can be relatively positioned. It wraps the media background and any content laid over it. The media background is absolutely positioned inside the parent and sized with `object-fit`.
- Because the media background is absolutely positioned, it doesn't affect the parent's height, just like a CSS background image. Set a `min-height` on the parent if you need a certain amount of the background to show.
- `.media-background` crops to fill the container (`object-fit: cover`) by default. Add one of Bootstrap's `.object-fit-*` classes to change that.
- Media backgrounds use the browser's native `object-fit`. v1's objectFitPolyfill and its `mediaBackground` jQuery plugin are removed.


## Usage

Media backgrounds can be `<img>`, `<picture>`, or `<video>` elements. Where the `.media-background` class goes depends on the element.

### Image

Apply `.media-background` directly to the `<img>` element. Media backgrounds are usually decorative, so give them an empty `alt` attribute.

<div class="media-background-container">
  <img class="media-background" src="https://picsum.photos/id/1018/1200/400" alt="">
  <div class="p-5">
    Your content here...
  </div>
</div>

{% highlight 'html' %}
<div class="media-background-container">
  <img class="media-background" srcset="..." src="..." alt="">
  Your content here...
</div>
{% endhighlight %}

### Picture

Apply `.media-background` to the inner `<img>` element, not to the `<source>` elements.

<div class="media-background-container">
  <picture>
    <source srcset="https://picsum.photos/id/1018/1200/400" media="(min-width: 768px)">
    <source srcset="https://picsum.photos/id/1018/768/400" media="(min-width: 576px)">
    <img class="media-background" src="https://picsum.photos/id/1018/576/400" alt="">
  </picture>
  <div class="p-5">
    Your content here...
  </div>
</div>

{% highlight 'html' %}
<div class="media-background-container">
  <picture>
    <source srcset="..." media="...">
    <source srcset="..." media="...">
    <img class="media-background" src="..." alt="">
  </picture>
  Your content here...
</div>
{% endhighlight %}

Always include an `<img>` as the last child of the `<picture>`, with its `src` set. Browsers use it when no `<source>` matches.

### Video

Apply `.media-background` directly to the `<video>` element, not to the `<source>` elements.

Media background videos must use the `<video>` element. YouTube and most other embed services use iframes, which media backgrounds don't support.

<div class="media-background-container">
  <video class="media-background" muted playsinline>
    <source src="https://www.ucf.edu/wp-content/uploads/2017/01/Vignette-One-02.mp4" type="video/mp4">
  </video>
  <div class="p-5 text-white">
    Your content here...
  </div>
</div>

{% highlight 'html' %}
<div class="media-background-container">
  <video class="media-background" muted playsinline>
    <source src="..." type="video/mp4">
  </video>
  Your content here...
</div>
{% endhighlight %}

{% callout 'danger' %}
#### Mute your video!

**Never include sound on media background videos.** Always include the `muted` attribute.
{% endcallout %}

{% callout 'warning' %}
#### Media background video accessibility

[WCAG 2.1 requires](https://www.w3.org/TR/WCAG21/#pause-stop-hide) that **video that plays automatically for more than 5 seconds can be paused by the user**. Athena doesn't include a pause control. We suggest a [toggle button]({{ '/components/buttons' | url }}#toggle-states) with a few lines of JavaScript that call the video's `play()` and `pause()` methods. The control should be **visible to all users**, **placed near the video**, and **usable from the keyboard**. Respect `prefers-reduced-motion` too: don't autoplay when the user has asked for reduced motion.

Choose background video carefully. Flashing lights, fast cuts, and fast-moving imagery don't belong behind page content. Slow vignettes with few cuts work best.
{% endcallout %}

{% callout 'warning' %}
#### Media background videos on mobile devices

Mobile browsers only autoplay video that is muted, so always include the `muted` and `playsinline` attributes. Add a [`poster` image](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video#poster) as well. It shows while the video loads and on devices with data-saving settings that block video.

**Keep the video file small.** Large background videos slow the page, hurt search ranking, and use up visitors' data and battery. Compress the file for the web (tools such as [ffmpeg](https://www.ffmpeg.org/) help), and consider a still image on phones.
{% endcallout %}

### Object-fit

`.media-background` uses `object-fit: cover` by default, which fills the container and crops the edges. To change that, add one of Bootstrap's object-fit classes:

- `.object-fit-cover` (the default for media backgrounds)
- `.object-fit-contain`
- `.object-fit-fill`
- `.object-fit-scale`
- `.object-fit-none`

v1's `.object-fit-scale-down` is `.object-fit-scale` in Bootstrap 5. v1's `.object-fit-none` unset the rule; Bootstrap's sets `object-fit: none`, which shows the media at its natural size. Each class also has responsive forms, such as `.object-fit-md-contain`. See [MDN's `object-fit` reference](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit) for how each value behaves.

### Object-position

Set `object-position` inline or in your own CSS to control which part of the media stays in view when it's cropped. The `data-object-position` attribute that v1's polyfill needed is no longer required.

{% highlight 'html' %}
<img class="media-background" src="..." alt="" style="object-position: 0 50%;">
{% endhighlight %}


## Dynamic media background insertion

Media backgrounds added to the page after it loads work with no setup. v1's `mediaBackground` jQuery plugin is removed.
