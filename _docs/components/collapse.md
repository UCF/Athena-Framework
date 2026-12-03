---
layout: docs
title: Collapse
description: Toggle the visibility of content across your project with a few classes and Athena's JavaScript.
tags: components
---

The collapse component toggles the visibility of content on your pages with a few classes and Athena's JavaScript.


## Contents

{:toc}


## How it works

The collapse plugin shows and hides content with a few classes:

- `.collapse` hides content
- `.collapsing` is applied during transitions
- `.collapse.show` shows content

Collapsing an element animates its `height` from its current value to `0`. Because of how CSS handles animations, you cannot use `padding` on a `.collapse` element. Use the class as an independent wrapping element instead. The animation is turned off for users who have reduced motion enabled.


## Example

Click the buttons below to show and hide another element.

You can use a link with the `href` attribute, or a button with the `data-bs-target` attribute. In both cases, `data-bs-toggle="collapse"` is required.

{% example %}
<p class="d-flex gap-1">
  <a class="btn btn-primary" data-bs-toggle="collapse" href="#collapseExample" role="button" aria-expanded="false" aria-controls="collapseExample">
    Link with href
  </a>
  <button class="btn btn-primary" type="button" data-bs-toggle="collapse" data-bs-target="#collapseExample" aria-expanded="false" aria-controls="collapseExample">
    Button with data-bs-target
  </button>
</p>
<div class="collapse" id="collapseExample">
  <div class="card card-body">
    Some placeholder content for the collapse component. This panel is hidden by default but revealed when the user activates the relevant trigger.
  </div>
</div>
{% endexample %}


## Horizontal

Add `.collapse-horizontal` to the collapsible element to animate its `width` instead of its `height`. Set a `width` on the immediate child element.

{% example %}
<p>
  <button class="btn btn-primary" type="button" data-bs-toggle="collapse" data-bs-target="#collapseWidthExample" aria-expanded="false" aria-controls="collapseWidthExample">
    Toggle width collapse
  </button>
</p>
<div style="min-height: 120px;">
  <div class="collapse collapse-horizontal" id="collapseWidthExample">
    <div class="card card-body" style="width: 300px;">
      This is some placeholder content for a horizontal collapse. It's hidden by default and shown when triggered.
    </div>
  </div>
</div>
{% endexample %}


## Multiple toggles and targets

A `<button>` or `<a>` can show and hide multiple elements by referencing them with a selector in its `data-bs-target` or `href` attribute. Multiple toggles can also show and hide the same element.

{% example %}
<p class="d-flex gap-1">
  <a class="btn btn-primary" data-bs-toggle="collapse" href="#multiCollapseExample1" role="button" aria-expanded="false" aria-controls="multiCollapseExample1">Toggle first element</a>
  <button class="btn btn-primary" type="button" data-bs-toggle="collapse" data-bs-target="#multiCollapseExample2" aria-expanded="false" aria-controls="multiCollapseExample2">Toggle second element</button>
  <button class="btn btn-primary" type="button" data-bs-toggle="collapse" data-bs-target=".multi-collapse" aria-expanded="false" aria-controls="multiCollapseExample1 multiCollapseExample2">Toggle both elements</button>
</p>
<div class="row">
  <div class="col">
    <div class="collapse multi-collapse" id="multiCollapseExample1">
      <div class="card card-body">
        Some placeholder content for the first collapse component of this multi-collapse example.
      </div>
    </div>
  </div>
  <div class="col">
    <div class="collapse multi-collapse" id="multiCollapseExample2">
      <div class="card card-body">
        Some placeholder content for the second collapse component of this multi-collapse example.
      </div>
    </div>
  </div>
</div>
{% endexample %}


## Accordion

To build an accordion, use the [accordion component]({{ '/components/accordion' | url }}), which is built on collapse. In v1 we built accordions out of cards; that pattern is no longer needed.


## Accessibility

Add `aria-expanded` to the control element. This attribute conveys the current state of the collapsible element to screen readers and similar assistive technologies. If the collapsible element is closed by default, use `aria-expanded="false"`. If you've set it to be open by default with the `show` class, use `aria-expanded="true"` instead. The plugin toggles this attribute on the control automatically when the collapsible element opens or closes, whether through JavaScript or because the user triggered another control tied to the same element. If the control is not a `<button>`, add `role="button"` to it.

If your control targets a single collapsible element (its `data-bs-target` points to an `id` selector), add `aria-controls` with the `id` of the collapsible element. Modern screen readers use this attribute to give users a shortcut to the collapsible element itself.

### Keyboard navigation

Athena adds keyboard support that Bootstrap does not provide. For a group of collapse toggles whose targets share the same `data-bs-parent` (as in an accordion), and that sit inside that parent element:

- **Up Arrow and Down Arrow** move focus to the previous or next toggle in the group.
- **Home and End** move focus to the first or last toggle in the group.
- **Space** activates link-based toggles (`<a>` elements). Buttons already respond to Space natively.

This behavior is included in Athena's JavaScript and needs no setup.


## Usage

### Via data attributes

Add `data-bs-toggle="collapse"` and a `data-bs-target` to the element to automatically assign control of one or more collapsible elements. The `data-bs-target` attribute accepts a CSS selector. Add the class `collapse` to the collapsible element. If you'd like it to default open, add the class `show` too.

To add accordion-like group management to a collapsible area, add `data-bs-parent="#selector"` to each collapsible element.

### Via JavaScript

Enable manually with:

{% highlight 'js' %}
const collapseElementList = document.querySelectorAll('.collapse');
const collapseList = [...collapseElementList].map((el) => new bootstrap.Collapse(el));
{% endhighlight %}

### Options

Options can be passed as data attributes or in JavaScript. For data attributes, append the option name to `data-bs-`, as in `data-bs-parent=""`.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `parent` | selector, DOM element | `null` | If a parent is provided, all collapsible elements under that parent close when this one is shown, like a traditional accordion. Set this on the collapsible element, not the toggle. |
| `toggle` | boolean | `true` | Toggles the collapsible element on invocation. |

### Methods

Create a collapse instance with the constructor:

{% highlight 'js' %}
const bsCollapse = new bootstrap.Collapse('#myCollapse', {
  toggle: false
});
{% endhighlight %}

| Method | Description |
| --- | --- |
| `toggle()` | Toggles a collapsible element to shown or hidden. Returns to the caller before the element has actually been shown or hidden (before `shown.bs.collapse` or `hidden.bs.collapse` fires). |
| `show()` | Shows a collapsible element. Returns before the element has actually been shown. |
| `hide()` | Hides a collapsible element. Returns before the element has actually been hidden. |
| `dispose()` | Destroys the collapse instance. |
| `bootstrap.Collapse.getInstance(element)` | Returns the collapse instance associated with an element, or `null`. |
| `bootstrap.Collapse.getOrCreateInstance(element, options)` | Returns the collapse instance associated with an element, or creates one. |

### Events

| Event type | Description |
| --- | --- |
| `show.bs.collapse` | Fires immediately when the `show()` method is called. |
| `shown.bs.collapse` | Fires when a collapse element has been made visible and CSS transitions have finished. |
| `hide.bs.collapse` | Fires immediately when the `hide()` method has been called. |
| `hidden.bs.collapse` | Fires when a collapse element has been hidden and CSS transitions have finished. |

{% highlight 'js' %}
const myCollapsible = document.getElementById('myCollapsible');

myCollapsible.addEventListener('hidden.bs.collapse', () => {
  // do something…
});
{% endhighlight %}
