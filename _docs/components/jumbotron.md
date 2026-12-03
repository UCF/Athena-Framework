---
layout: docs
title: Jumbotron
description: A lightweight, flexible component for showcasing hero unit style content.
tags: components
---

A lightweight, flexible component that can optionally extend the entire viewport to showcase key messages on your site.

{% callout 'info' %}
#### An Athena component

Bootstrap 5 removed the jumbotron. Athena keeps `.jumbotron` and `.jumbotron-fluid` as its own component because UCF sites use them widely. Bootstrap's documentation no longer covers them; this page does.
{% endcallout %}


## Example

{% example %}
<div class="jumbotron">
  <h1 class="display-3">Hello, world!</h1>
  <p class="lead">This is a simple hero unit, a jumbotron-style component for calling extra attention to featured content or information.</p>
  <hr class="my-4">
  <p>It uses utility classes for typography and spacing to space content out within the larger container.</p>
  <p class="lead">
    <a class="btn btn-primary btn-lg" href="#">Learn more</a>
  </p>
</div>
{% endexample %}

To make the jumbotron full width, add the `.jumbotron-fluid` modifier class and add a `.container` or `.container-fluid` within. `.jumbotron-fluid` removes the horizontal padding so the inner container lines up with the rest of the page.

{% example %}
<div class="jumbotron jumbotron-fluid">
  <div class="container">
    <h1 class="display-3">Fluid jumbotron</h1>
    <p class="lead">This is a modified jumbotron that occupies the entire horizontal space of its parent.</p>
  </div>
</div>
{% endexample %}


## Customizing

Jumbotrons work with Athena's [background color]({{ '/utilities/colors' | url }}#background-colors) and [media background]({{ '/utilities/media-backgrounds' | url }}) utilities. In Athena, `.bg-{color}` also sets an accessible text color, so a gold or black jumbotron needs no separate text class. For a dark jumbotron, you can also add `data-bs-theme="dark"` so that nested components pick up their dark-mode colors.

{% example %}
<div class="jumbotron jumbotron-fluid bg-primary">
  <div class="container">
    <h1 class="display-3">Fluid jumbotron</h1>
    <p class="lead">Bold Gold background with black text.</p>
  </div>
</div>
<div class="jumbotron jumbotron-fluid bg-secondary" data-bs-theme="dark">
  <div class="container">
    <h1 class="display-3 text-primary">Fluid jumbotron</h1>
    <p class="lead">Black background with white text. Gold text is fine here; it only fails contrast on light backgrounds.</p>
  </div>
</div>
<div class="jumbotron jumbotron-fluid media-background-container bg-secondary" data-bs-theme="dark">
  <img class="media-background object-fit-cover opacity-50" src="//via.placeholder.com/800x400" alt="">
  <div class="container">
    <h1 class="display-3">Fluid jumbotron</h1>
    <p class="lead">A media background behind the content.</p>
  </div>
</div>
{% endexample %}

When you put text over a photo, make sure it stays readable at every viewport width. Lowering the image's opacity over a `.bg-secondary` jumbotron, as above, or placing the text on a `.bg-secondary-t-{1,2,3}` panel both help.
