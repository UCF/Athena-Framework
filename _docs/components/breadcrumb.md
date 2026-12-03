---
layout: docs
title: Breadcrumb
description: Indicate the current page's location within a navigational hierarchy.
tags: components
---

Indicate the current page's location within a navigational hierarchy. Separators are added automatically in CSS through [`::before`](https://developer.mozilla.org/en-US/docs/Web/CSS/::before) and [`content`](https://developer.mozilla.org/en-US/docs/Web/CSS/content).

Athena's breadcrumbs have no background or padding, use a smaller font size, and set the current page in bold.


## Contents

{:toc}


## Examples

Wrap an ordered list in a `<nav>` element.

{% example %}
<nav aria-label="breadcrumb">
  <ol class="breadcrumb">
    <li class="breadcrumb-item active" aria-current="page">Home</li>
  </ol>
</nav>

<nav aria-label="breadcrumb">
  <ol class="breadcrumb">
    <li class="breadcrumb-item"><a href="#">Home</a></li>
    <li class="breadcrumb-item active" aria-current="page">Library</li>
  </ol>
</nav>

<nav aria-label="breadcrumb">
  <ol class="breadcrumb">
    <li class="breadcrumb-item"><a href="#">Home</a></li>
    <li class="breadcrumb-item"><a href="#">Library</a></li>
    <li class="breadcrumb-item active" aria-current="page">Data</li>
  </ol>
</nav>
{% endexample %}

v1 also documented breadcrumbs built from bare links inside `<nav class="breadcrumb">`. Bootstrap 5 documents list markup only, so use the pattern above.


## Dividers

Dividers come from the `--bs-breadcrumb-divider` custom property. Change it on the `.breadcrumb` element with an inline style or your own CSS. Quote the value, since it is used as CSS `content`.

{% example %}
<nav style="--bs-breadcrumb-divider: '>';" aria-label="breadcrumb">
  <ol class="breadcrumb">
    <li class="breadcrumb-item"><a href="#">Home</a></li>
    <li class="breadcrumb-item active" aria-current="page">Library</li>
  </ol>
</nav>
{% endexample %}

Set the property to an empty string (`--bs-breadcrumb-divider: '';`) to remove dividers.


## Accessibility

Breadcrumbs are a navigation, so give the `<nav>` element a meaningful label such as `aria-label="breadcrumb"`, and add `aria-current="page"` to the last item to show that it represents the current page.

For more information, see the [ARIA Authoring Practices Guide breadcrumb pattern](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/).
