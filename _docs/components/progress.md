---
layout: docs
title: Progress
description: Documentation and examples for using progress bars, featuring support for stacked bars, animated backgrounds, and text labels.
tags: components
---

Use the progress component for displaying simple or complex progress bars. It doesn't use [the HTML5 `<progress>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/progress), so you can stack progress bars, animate them, and place text labels over them.


## Contents

{:toc}


## How it works

Progress components are built with two HTML elements, some CSS to set the width, and a few attributes.

- The outer `.progress` is the wrapper. It indicates the max value of the progress bar and carries the `role="progressbar"` and `aria` attributes.
- The inner `.progress-bar` indicates the progress so far.
- The `.progress-bar` requires an inline style, utility class, or custom CSS to set its width.
- Give the `.progress` an `aria-label` (or `aria-labelledby`) so assistive technologies know what it measures.

{% callout 'info' %}
#### Changed in v2

Bootstrap 5.3 moved `role="progressbar"` and the `aria-value*` attributes from `.progress-bar` to the `.progress` wrapper. Update any v1 markup that puts them on the inner bar.
{% endcallout %}

{% example %}
<div class="progress mb-3" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar" style="width: 0%"></div>
</div>
<div class="progress mb-3" role="progressbar" aria-label="Basic example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar" style="width: 25%"></div>
</div>
<div class="progress mb-3" role="progressbar" aria-label="Basic example" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar" style="width: 50%"></div>
</div>
<div class="progress mb-3" role="progressbar" aria-label="Basic example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar" style="width: 75%"></div>
</div>
<div class="progress" role="progressbar" aria-label="Basic example" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar" style="width: 100%"></div>
</div>
{% endexample %}

Athena's default bar is gray. Use a [background utility](#backgrounds), such as `.bg-primary`, to give it a color.

The [sizing utilities]({{ '/utilities/sizing' | url }}) can also set the bar's width.

{% example %}
<div class="progress" role="progressbar" aria-label="Basic example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar w-75"></div>
</div>
{% endexample %}


## Labels

Add labels to your progress bars by placing text within the `.progress-bar`.

{% example %}
<div class="progress" role="progressbar" aria-label="Example with label" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar" style="width: 25%">25%</div>
</div>
{% endexample %}

Label text is clipped by the bar's width. For long labels, or for bars that start near zero, put the label outside the progress component.


## Height

Set a `height` on the `.progress` and the inner `.progress-bar` resizes to match.

{% example %}
<div class="progress mb-3" role="progressbar" aria-label="Example 1px high" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="height: 1px">
  <div class="progress-bar" style="width: 25%"></div>
</div>
<div class="progress" role="progressbar" aria-label="Example 20px high" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" style="height: 20px">
  <div class="progress-bar" style="width: 25%"></div>
</div>
{% endexample %}


## Backgrounds

Use background utility classes to change the appearance of individual progress bars. In Athena, `.bg-{color}` also sets an accessible text color for any label inside the bar.

{% example %}
<div class="progress mb-3" role="progressbar" aria-label="Primary example" aria-valuenow="20" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar bg-primary" style="width: 20%"></div>
</div>
<div class="progress mb-3" role="progressbar" aria-label="Success example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar bg-success" style="width: 25%"></div>
</div>
<div class="progress mb-3" role="progressbar" aria-label="Info example" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar bg-info" style="width: 50%"></div>
</div>
<div class="progress mb-3" role="progressbar" aria-label="Warning example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar bg-warning" style="width: 75%"></div>
</div>
<div class="progress" role="progressbar" aria-label="Danger example" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar bg-danger" style="width: 100%"></div>
</div>
{% endexample %}

{% include callout-warning-color-assistive-technologies.md %}

### Dark backgrounds

Add Athena's `.progress-inverse` class to `.progress` to lighten the track against dark backgrounds. This is an Athena-owned modifier and is kept in v2.

{% example %}
<div class="bg-secondary p-3" data-bs-theme="dark">
  <div class="progress progress-inverse mb-3" role="progressbar" aria-label="Primary example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100">
    <div class="progress-bar bg-primary" style="width: 25%"></div>
  </div>
  <div class="progress progress-inverse mb-3" role="progressbar" aria-label="Info example" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
    <div class="progress-bar bg-info" style="width: 50%"></div>
  </div>
  <div class="progress progress-inverse" role="progressbar" aria-label="Danger example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
    <div class="progress-bar bg-danger" style="width: 75%"></div>
  </div>
</div>
{% endexample %}


## Multiple bars

To show several bars in one track, wrap a set of progress components in `.progress-stacked`. Each `.progress` sets its own width and carries its own `aria` attributes.

{% example %}
<div class="progress-stacked">
  <div class="progress" role="progressbar" aria-label="Segment one" aria-valuenow="15" aria-valuemin="0" aria-valuemax="100" style="width: 15%">
    <div class="progress-bar bg-primary"></div>
  </div>
  <div class="progress" role="progressbar" aria-label="Segment two" aria-valuenow="30" aria-valuemin="0" aria-valuemax="100" style="width: 30%">
    <div class="progress-bar bg-success"></div>
  </div>
  <div class="progress" role="progressbar" aria-label="Segment three" aria-valuenow="20" aria-valuemin="0" aria-valuemax="100" style="width: 20%">
    <div class="progress-bar bg-info"></div>
  </div>
</div>
{% endexample %}


## Striped

Add `.progress-bar-striped` to any `.progress-bar` to apply a stripe via CSS gradient over the progress bar's background color.

{% example %}
<div class="progress mb-3" role="progressbar" aria-label="Default striped example" aria-valuenow="10" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar progress-bar-striped" style="width: 10%"></div>
</div>
<div class="progress mb-3" role="progressbar" aria-label="Success striped example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar progress-bar-striped bg-success" style="width: 25%"></div>
</div>
<div class="progress mb-3" role="progressbar" aria-label="Info striped example" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar progress-bar-striped bg-info" style="width: 50%"></div>
</div>
<div class="progress mb-3" role="progressbar" aria-label="Warning striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar progress-bar-striped bg-warning" style="width: 75%"></div>
</div>
<div class="progress" role="progressbar" aria-label="Danger striped example" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar progress-bar-striped bg-danger" style="width: 100%"></div>
</div>
{% endexample %}


## Animated stripes

The striped gradient can also be animated. Add `.progress-bar-animated` to `.progress-bar` to animate the stripes right to left via CSS animations. The animation is turned off for visitors who have asked their system to reduce motion.

<div class="afd-example">
  <div class="progress mb-3" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
    <div class="progress-bar progress-bar-striped bg-primary" style="width: 75%"></div>
  </div>
  <button type="button" class="btn btn-default afd-toggle-animated-progress" data-bs-toggle="button" aria-pressed="false">
    Toggle animation
  </button>
</div>

{% highlight 'html' %}
<div class="progress" role="progressbar" aria-label="Animated striped example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar progress-bar-striped progress-bar-animated bg-primary" style="width: 75%"></div>
</div>
{% endhighlight %}
