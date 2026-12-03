---
layout: docs
title: Spinners
description: Indicate the loading state of a component or page with spinners, built entirely with HTML and CSS.
tags: components
---

Spinners can be used to show the loading state in your projects. They're built only with HTML and CSS, meaning you don't need any JavaScript to create them. You will, however, need some custom JavaScript to toggle their visibility. Their appearance, alignment, and sizing can be easily customized with utility classes. Spinners are new in Athena v2, from Bootstrap 5.

For accessibility purposes, each loader here includes `role="status"` and a nested `<span class="visually-hidden">Loading...</span>`.

{% callout 'info' %}
#### Spinners stay round

The UCF brand calls for square corners, and Athena v2 squares off buttons, cards, form fields, images, and modals. Spinners are an intentional exception. Their circular shape is what tells visitors something is loading, so Athena leaves them round.
{% endcallout %}


## Contents

{:toc}


## Border spinner

Use the border spinners for a lightweight loading indicator.

{% example %}
<div class="spinner-border" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
{% endexample %}

### Colors

The border spinner uses `currentColor` for its `border-color`, meaning you can customize the color with [text color utilities]({{ '/utilities/colors' | url }}#text-colors). Use `.text-primary-emphasis` rather than `.text-primary` on light backgrounds, since Bold Gold doesn't have enough contrast against white.

{% example %}
<div class="spinner-border text-primary-emphasis" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
<div class="spinner-border text-secondary" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
<div class="spinner-border text-default" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
<div class="spinner-border text-success-emphasis" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
<div class="spinner-border text-danger-emphasis" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
{% endexample %}

On a dark background, plain `.text-primary` works:

{% example %}
<div class="bg-secondary p-3" data-bs-theme="dark">
  <div class="spinner-border text-primary" role="status">
    <span class="visually-hidden">Loading...</span>
  </div>
  <div class="spinner-border text-white" role="status">
    <span class="visually-hidden">Loading...</span>
  </div>
</div>
{% endexample %}

{% callout 'info' %}
#### Why not use `border-color` utilities?

Each border spinner specifies a `transparent` border for at least one side, so `.border-{color}` utilities would override that.
{% endcallout %}


## Growing spinner

If you don't fancy a border spinner, switch to the grow spinner. While it doesn't technically spin, it does repeatedly grow.

{% example %}
<div class="spinner-grow" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
{% endexample %}

Once again, this spinner is built with `currentColor`, so you can easily change its appearance with [text color utilities]({{ '/utilities/colors' | url }}#text-colors).

{% example %}
<div class="spinner-grow text-primary-emphasis" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
<div class="spinner-grow text-secondary" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
<div class="spinner-grow text-default" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
{% endexample %}


## Alignment

Spinners are built with `rem`s, `currentColor`, and `display: inline-block`. This means they can easily be resized, recolored, and quickly aligned.

### Margin

Use [margin utilities]({{ '/utilities/spacing' | url }}) like `.m-5` for easy spacing.

{% example %}
<div class="spinner-border m-5" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
{% endexample %}

### Placement

Use [flexbox utilities]({{ '/utilities/flexbox' | url }}), [float utilities]({{ '/utilities/float' | url }}), or [text alignment]({{ '/utilities/typography' | url }}) utilities to place spinners exactly where you need them in any situation.

#### Flex

{% example %}
<div class="d-flex justify-content-center">
  <div class="spinner-border" role="status">
    <span class="visually-hidden">Loading...</span>
  </div>
</div>
{% endexample %}

{% example %}
<div class="d-flex align-items-center">
  <strong role="status">Loading...</strong>
  <div class="spinner-border ms-auto" aria-hidden="true"></div>
</div>
{% endexample %}

#### Floats

{% example %}
<div class="clearfix">
  <div class="spinner-border float-end" role="status">
    <span class="visually-hidden">Loading...</span>
  </div>
</div>
{% endexample %}

#### Text align

{% example %}
<div class="text-center">
  <div class="spinner-border" role="status">
    <span class="visually-hidden">Loading...</span>
  </div>
</div>
{% endexample %}


## Size

Add `.spinner-border-sm` and `.spinner-grow-sm` to make a smaller spinner that can quickly be used within other components.

{% example %}
<div class="spinner-border spinner-border-sm" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
<div class="spinner-grow spinner-grow-sm" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
{% endexample %}

Or, use custom CSS or inline styles to change the dimensions as needed.

{% example %}
<div class="spinner-border" style="width: 3rem; height: 3rem;" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
<div class="spinner-grow" style="width: 3rem; height: 3rem;" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
{% endexample %}


## Buttons

Use spinners within buttons to indicate an action is currently processing or taking place. You may also swap the text out of the spinner element and use button text as needed.

{% example %}
<button class="btn btn-primary" type="button" disabled>
  <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
  <span class="visually-hidden" role="status">Loading...</span>
</button>
<button class="btn btn-primary" type="button" disabled>
  <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
  <span role="status">Loading...</span>
</button>
{% endexample %}

{% example %}
<button class="btn btn-primary" type="button" disabled>
  <span class="spinner-grow spinner-grow-sm" aria-hidden="true"></span>
  <span class="visually-hidden" role="status">Loading...</span>
</button>
<button class="btn btn-primary" type="button" disabled>
  <span class="spinner-grow spinner-grow-sm" aria-hidden="true"></span>
  <span role="status">Loading...</span>
</button>
{% endexample %}


## Reduced motion

For visitors who have asked their system to reduce motion, the spinner animation slows from 0.75 seconds per cycle to 1.5 seconds rather than stopping, so that the loading state is still communicated. Motion alone shouldn't carry the message, though: always include text, visible or visually hidden, that names the state.
