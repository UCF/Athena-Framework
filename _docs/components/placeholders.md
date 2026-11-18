---
layout: docs
title: Placeholders
description: Use loading placeholders for your components or pages to indicate something may still be loading.
tags: components
---

## Contents

{:toc}


## About

Placeholders can be used to enhance the experience of your application. They're built only with HTML and CSS, meaning you don't need any JavaScript to create them. You will, however, need some custom JavaScript to toggle their visibility. Their appearance, color, and sizing can be easily customized with utility classes. Placeholders are new in Athena v2, from Bootstrap 5.

Placeholders have square corners in Athena, like the rest of the brand's shapes.


## Example

In the example below, we take a typical card component and recreate it with placeholders applied to create a "loading card." Size and proportions are the same between the two.

{% example %}
<div class="row row-cols-1 row-cols-md-2 g-4">
  <div class="col">
    <div class="card">
      <img src="//via.placeholder.com/400x180" class="card-img-top" alt="">
      <div class="card-body">
        <h5 class="card-title">Card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
        <a href="#" class="btn btn-primary">Go somewhere</a>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card" aria-hidden="true">
      <div class="card-img-top bg-body-secondary" style="height: 180px;"></div>
      <div class="card-body">
        <h5 class="card-title placeholder-glow">
          <span class="placeholder col-6"></span>
        </h5>
        <p class="card-text placeholder-glow">
          <span class="placeholder col-7"></span>
          <span class="placeholder col-4"></span>
          <span class="placeholder col-4"></span>
          <span class="placeholder col-6"></span>
          <span class="placeholder col-8"></span>
        </p>
        <a class="btn btn-primary disabled placeholder col-6" aria-disabled="true"></a>
      </div>
    </div>
  </div>
</div>
{% endexample %}


## How it works

Create placeholders with the `.placeholder` class and a grid column class (for example, `.col-6`) to set the `width`. They can replace the text inside an element or be added as a modifier class to an existing component.

We apply additional styling to `.btn`s via `::before` to ensure the `height` is respected. You may extend this pattern for other situations as needed, or add a `&nbsp;` within the element to reflect the height when actual text is rendered in its place.

{% example %}
<p aria-hidden="true">
  <span class="placeholder col-6"></span>
</p>

<a class="btn btn-primary disabled placeholder col-4" aria-disabled="true"></a>
{% endexample %}

{% callout 'info' %}
#### Hide placeholders from assistive technologies

The use of `aria-hidden="true"` only indicates that the element should be hidden from screen readers. The _loading_ behavior of the placeholder depends on how authors will actually use the placeholder styles, how they plan to update things, and so on. Some JavaScript code may be needed to _swap_ the state of the placeholder and inform users of assistive technologies of the update.
{% endcallout %}

### Width

You can change the `width` through grid column classes, width utilities, or inline styles.

{% example %}
<span class="placeholder col-6"></span>
<span class="placeholder w-75"></span>
<span class="placeholder" style="width: 25%;"></span>
{% endexample %}

### Color

By default, the `placeholder` uses `currentColor`. This can be overridden with a custom color or utility class.

{% example %}
<span class="placeholder col-12"></span>

<span class="placeholder col-12 bg-primary"></span>
<span class="placeholder col-12 bg-secondary"></span>
<span class="placeholder col-12 bg-default"></span>
<span class="placeholder col-12 bg-light"></span>
{% endexample %}

### Sizing

The size of `.placeholder`s is based on the typographic style of the parent element. Customize them with sizing modifiers: `.placeholder-lg`, `.placeholder-sm`, or `.placeholder-xs`.

{% example %}
<span class="placeholder col-12 placeholder-lg"></span>
<span class="placeholder col-12"></span>
<span class="placeholder col-12 placeholder-sm"></span>
<span class="placeholder col-12 placeholder-xs"></span>
{% endexample %}

### Animation

Animate placeholders with `.placeholder-glow` or `.placeholder-wave` to better convey the perception of something being _actively_ loaded. The animations are turned off for visitors who have asked their system to reduce motion.

{% example %}
<p class="placeholder-glow">
  <span class="placeholder col-12"></span>
</p>

<p class="placeholder-wave">
  <span class="placeholder col-12"></span>
</p>
{% endexample %}
