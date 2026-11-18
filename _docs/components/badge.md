---
layout: docs
title: Badges
description: Documentation and examples for badges, our small count and labeling component.
tags: components
---

Small and adaptive tag for adding context to just about any content.


## Contents

{:toc}


## Example

Badges scale to match the size of the immediate parent element. A minimum font size keeps badge text readable. Athena sets badge text in uppercase with added letter spacing, and lets long badges wrap.

{% example %}
<h1>Example heading <span class="badge text-bg-default">New</span></h1>
<h2>Example heading <span class="badge text-bg-default">New</span></h2>
<h3>Example heading <span class="badge text-bg-default">New</span></h3>
<h4>Example heading <span class="badge text-bg-default">New</span></h4>
<h5>Example heading <span class="badge text-bg-default">New</span></h5>
<h6>Example heading <span class="badge text-bg-default">New</span></h6>
{% endexample %}


## Background colors

Set a badge's color with a `.text-bg-{color}` helper, which pairs the background with an accessible text color. These replace v1's `.badge-{color}` classes.

{% example %}
<span class="badge text-bg-default">Default</span>
<span class="badge text-bg-primary">Primary</span>
<span class="badge text-bg-secondary">Secondary</span>
<span class="badge text-bg-success">Success</span>
<span class="badge text-bg-info">Info</span>
<span class="badge text-bg-warning">Warning</span>
<span class="badge text-bg-danger">Danger</span>
<span class="badge text-bg-light">Light</span>
<span class="badge text-bg-dark">Dark</span>
{% endexample %}

{% include callout-warning-color-assistive-technologies.md %}

Badges have square corners, like every other Athena component. Pill badges (`.badge-pill`) are not available in v2.


## Buttons

Badges can be used inside links or buttons to provide a counter.

{% example %}
<button type="button" class="btn btn-secondary">
  Notifications <span class="badge text-bg-primary">4</span>
</button>
{% endexample %}

Unless the context is clear, add visually hidden text so screen reader users know what the count means.

{% example %}
<button type="button" class="btn btn-default">
  Messages <span class="badge text-bg-secondary">9 <span class="visually-hidden">unread messages</span></span>
</button>
{% endexample %}


## Links

The `.badge` classes can be used on `<a>` elements. Bootstrap 5 does not give badge links their own hover or focus styles, so make sure the link's purpose is clear from its text.

{% example %}
<a href="#" class="badge text-bg-default">Default</a>
<a href="#" class="badge text-bg-primary">Primary</a>
<a href="#" class="badge text-bg-secondary">Secondary</a>
{% endexample %}
