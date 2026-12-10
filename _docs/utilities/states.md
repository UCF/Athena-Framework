---
layout: docs
title: States
description: Athena's hover, focus, and active state utilities, including parent and child state changes.
tags: utilities
---

Athena's state utilities change an element's style on hover, focus, and active states, so you can build interactive effects without writing CSS. Bootstrap 5 has no equivalent.

The classes start with `.hover-`, but they apply on hover, focus, *and* active states. Keyboard users get the same effect as mouse users.


## Contents

{:toc}


## Basic state utilities

### Show/hide (opacity)

{% example %}
<a href="#" class="hover-show">Shown on hover</a>
<a href="#" class="hover-hide">Hidden on hover</a>
{% endexample %}

An element hidden with `.hover-show` is still in the page and can still receive focus. Don't hide content that users need to read before they interact with it.

Don't combine these classes with Bootstrap 5's `.fade`. In Bootstrap 5, `.fade` hides any element without `.show`, which overrides `.hover-hide`. The [compatibility layer]({{ '/migration' | url }}#compatibility-layer) keeps v1 markup that combines them working.

### Scale up/down

Scale transitions are turned off for users who set `prefers-reduced-motion`.

{% example %}
<a href="#" class="d-inline-block hover-scale-up">Zooms in on hover (scale+)</a>
<a href="#" class="d-inline-block hover-scale-down">Zooms out on hover (scale-)</a>
{% endexample %}

### Color transitions

{% example %}
<p><a href="#" class="hover-text-black">Transitions to black on hover</a></p>
<p><a href="#" class="hover-text-secondary">Transitions to secondary (black) on hover</a></p>
<div class="bg-secondary p-2">
  <a href="#" class="bg-secondary-link hover-text-white">Transitions to white on hover</a>
</div>
{% endexample %}

### Text underline

{% example %}
<a href="#" class="text-decoration-none hover-text-underline">Underlines on hover</a>
{% endexample %}

### Filters

Athena's [available filters]({{ '/utilities/filters' | url }}) also have their own set of state classes, which apply filter effects on hover/active/focus:

{% example %}
<img src="https://picsum.photos/id/1011/100/100" class="hover-filter-sepia" alt="Sample photo with a sepia filter on hover">
<img src="https://picsum.photos/id/1011/100/100" class="hover-filter-grayscale" alt="Sample photo with a grayscale filter on hover">
<img src="https://picsum.photos/id/1011/100/100" class="hover-filter-brightness" alt="Sample photo with a brightness filter on hover">
<img src="https://picsum.photos/id/1011/100/100" class="hover-filter-blur" alt="Sample photo with a blur filter on hover">
{% endexample %}

To _disable_ a filter on hover, use the `.hover-filter-none` class:

{% example %}
<img src="https://picsum.photos/id/1011/100/100" class="hover-filter-none filter-sepia" alt="Sample photo with a sepia filter that is removed on hover">
{% endexample %}


## Parent + child state utilities

To change a child element when its parent is hovered or focused, use the parent and child state utilities.

### How to use
Add `.hover-parent` to the parent element that triggers the effect, and a `.hover-child-*` class to the child. The available child classes are listed below. For keyboard users to trigger the effect, the parent must be focusable, such as a link.

Hover over the light blue backgrounds below to see the child element change.

### Show/hide (opacity)

{% example %}
<div class="hover-parent bg-info mb-1">
  <p class="hover-child-show p-2 d-inline-block bg-default">Shown on hover</p>
</div>

<div class="hover-parent bg-info mb-1">
  <p class="hover-child-hide p-2 d-inline-block bg-default">Hidden on hover</p>
</div>
{% endexample %}

### Scale up/down

{% example %}
<div class="hover-parent bg-info mb-1">
  <p class="hover-child-scale-up p-2 d-inline-block bg-default">Zooms in on hover (scale+)</p>
</div>

<div class="hover-parent bg-info mb-1">
  <p class="hover-child-scale-down p-2 d-inline-block bg-default">Zooms out on hover (scale-)</p>
</div>
{% endexample %}

### Color transitions

{% example %}
<div class="hover-parent bg-info mb-1">
  <p class="hover-child-text-white p-2 d-inline-block bg-secondary text-primary">Transitions from Bold Gold to white on hover</p>
</div>

<div class="hover-parent bg-info mb-1">
  <p class="hover-child-text-black p-2 d-inline-block bg-light">Transitions to black on hover</p>
</div>
{% endexample %}

### Text underline

{% example %}
<div class="hover-parent bg-info mb-1">
  <p class="hover-child-text-underline p-2 d-inline-block bg-default">Underlines on hover</p>
</div>
{% endexample %}

### Filters

{% example %}
<div class="hover-parent bg-info mb-1 pt-5">
    <img src="https://picsum.photos/id/1011/100/100" class="hover-child-filter-sepia" alt="Sample photo with a sepia filter when its parent is hovered">
</div>

<div class="hover-parent bg-info mb-1 pt-5">
    <img src="https://picsum.photos/id/1011/100/100" class="hover-child-filter-grayscale" alt="Sample photo with a grayscale filter when its parent is hovered">
</div>

<div class="hover-parent bg-info mb-1 pt-5">
    <img src="https://picsum.photos/id/1011/100/100" class="hover-child-filter-brightness" alt="Sample photo with a brightness filter when its parent is hovered">
</div>

<div class="hover-parent bg-info mb-1 pt-5">
    <img src="https://picsum.photos/id/1011/100/100" class="hover-child-filter-blur" alt="Sample photo with a blur filter when its parent is hovered">
</div>
{% endexample %}

### Pointer events

With more complex parent and child setups, you may need to adjust pointer events on the parent or child. See the [pointer event utilities]({{ '/utilities/pointer-events' | url }}).
