---
layout: docs
title: Filters
description: Apply sepia, grayscale, brightness, and blur effects to images with Athena's filter classes.
tags: utilities
---

Athena's filter classes apply CSS filter effects to images and other elements. Filters are an Athena addition; Bootstrap 5 doesn't include them.


## Contents

{:toc}


## Base filters

### Sepia

{% example %}
<img src="https://picsum.photos/id/1011/255/255" class="filter-sepia" alt="Sample photo with a sepia filter">
{% endexample %}

### Grayscale

{% example %}
<img src="https://picsum.photos/id/1011/255/255" class="filter-grayscale" alt="Sample photo with a grayscale filter">
{% endexample %}

### Brightness

{% example %}
<img src="https://picsum.photos/id/1011/255/255" class="filter-brightness" alt="Sample photo with a brightness filter">
{% endexample %}

### Blur

{% example %}
<img src="https://picsum.photos/id/1011/255/255" class="filter-blur" alt="Sample photo with a blur filter">
{% endexample %}

A filter on an element makes it the containing block for absolutely positioned children, which can affect [stretched links]({{ '/utilities/stretched-links' | url }}#identifying-the-containing-block).


## State change filter overrides

Combine a filter with [state classes]({{ '/utilities/states' | url }}) to change filters on hover, focus, and active states, including when a parent element changes state. See the [state class documentation]({{ '/utilities/states' | url }}#filters) for examples.
