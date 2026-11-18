---
layout: docs
title: Flexbox
description: Manage the layout, alignment, and sizing of flex containers and items with responsive flexbox utilities.
tags: utilities
---

Quickly manage the layout, alignment, and sizing of grid columns, navigation, components, and more with a full suite of responsive flexbox utilities. For more complex implementations, custom CSS may be necessary.


## Contents

{:toc}


## Enable flex behaviors

Apply `display` utilities to create a flexbox container and transform **direct children elements** into flex items. Flex containers and items are able to be modified further with additional flex properties.

{% example %}
<div class="d-flex p-2 afd-highlight">I'm a flexbox container!</div>
{% endexample %}

{% example %}
<div class="d-inline-flex p-2 afd-highlight">I'm an inline flexbox container!</div>
{% endexample %}

Responsive variations also exist for `.d-flex` and `.d-inline-flex`.

{% for bp in breakpoints %}
- `.d{{ bp.abbr }}-flex`
- `.d{{ bp.abbr }}-inline-flex`{% endfor %}


## Direction

Set the direction of flex items in a flex container with direction utilities. In most cases you can omit the horizontal class here as the browser default is `row`. However, you may encounter situations where you needed to explicitly set this value (like responsive layouts).

Use `.flex-row` to set a horizontal direction (the browser default), or `.flex-row-reverse` to start the horizontal direction from the opposite side.

{% example %}
<div class="d-flex flex-row afd-highlight mb-3">
  <div class="p-2 afd-highlight">Flex item 1</div>
  <div class="p-2 afd-highlight">Flex item 2</div>
  <div class="p-2 afd-highlight">Flex item 3</div>
</div>
<div class="d-flex flex-row-reverse afd-highlight">
  <div class="p-2 afd-highlight">Flex item 1</div>
  <div class="p-2 afd-highlight">Flex item 2</div>
  <div class="p-2 afd-highlight">Flex item 3</div>
</div>
{% endexample %}

Use `.flex-column` to set a vertical direction, or `.flex-column-reverse`  to start the vertical direction from the opposite side.

{% example %}
<div class="d-flex flex-column afd-highlight mb-3">
  <div class="p-2 afd-highlight">Flex item 1</div>
  <div class="p-2 afd-highlight">Flex item 2</div>
  <div class="p-2 afd-highlight">Flex item 3</div>
</div>
<div class="d-flex flex-column-reverse afd-highlight">
  <div class="p-2 afd-highlight">Flex item 1</div>
  <div class="p-2 afd-highlight">Flex item 2</div>
  <div class="p-2 afd-highlight">Flex item 3</div>
</div>
{% endexample %}

Responsive variations also exist for `flex-direction`.

{% for bp in breakpoints %}
- `.flex{{ bp.abbr }}-row`
- `.flex{{ bp.abbr }}-row-reverse`
- `.flex{{ bp.abbr }}-column`
- `.flex{{ bp.abbr }}-column-reverse`{% endfor %}

## Justify content

Use `justify-content` utilities on flexbox containers to change the alignment of flex items on the main axis (the x-axis to start, y-axis if `flex-direction: column`). Choose from `start` (browser default), `end`, `center`, `between`, `around`, or `evenly`.

<div class="afd-example">
  <div class="d-flex justify-content-start afd-highlight mb-3">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
  <div class="d-flex justify-content-end afd-highlight mb-3">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
  <div class="d-flex justify-content-center afd-highlight mb-3">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
  <div class="d-flex justify-content-between afd-highlight mb-3">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
  <div class="d-flex justify-content-around afd-highlight mb-3">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
  <div class="d-flex justify-content-evenly afd-highlight">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
</div>

{% highlight 'html' %}
<div class="d-flex justify-content-start">...</div>
<div class="d-flex justify-content-end">...</div>
<div class="d-flex justify-content-center">...</div>
<div class="d-flex justify-content-between">...</div>
<div class="d-flex justify-content-around">...</div>
<div class="d-flex justify-content-evenly">...</div>
{% endhighlight %}

Responsive variations also exist for `justify-content`.

{% for bp in breakpoints %}
- `.justify-content{{ bp.abbr }}-start`
- `.justify-content{{ bp.abbr }}-end`
- `.justify-content{{ bp.abbr }}-center`
- `.justify-content{{ bp.abbr }}-between`
- `.justify-content{{ bp.abbr }}-around`
- `.justify-content{{ bp.abbr }}-evenly`{% endfor %}


## Align items

Use `align-items` utilities on flexbox containers to change the alignment of flex items on the cross axis (the y-axis to start, x-axis if `flex-direction: column`). Choose from `start`, `end`, `center`, `baseline`, or `stretch` (browser default).

<div class="afd-example">
  <div class="d-flex align-items-start afd-highlight mb-3" style="height: 100px">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
  <div class="d-flex align-items-end afd-highlight mb-3" style="height: 100px">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
  <div class="d-flex align-items-center afd-highlight mb-3" style="height: 100px">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
  <div class="d-flex align-items-baseline afd-highlight mb-3" style="height: 100px">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
  <div class="d-flex align-items-stretch afd-highlight" style="height: 100px">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
</div>

{% highlight 'html' %}
<div class="d-flex align-items-start">...</div>
<div class="d-flex align-items-end">...</div>
<div class="d-flex align-items-center">...</div>
<div class="d-flex align-items-baseline">...</div>
<div class="d-flex align-items-stretch">...</div>
{% endhighlight %}

Responsive variations also exist for `align-items`.

{% for bp in breakpoints %}
- `.align-items{{ bp.abbr }}-start`
- `.align-items{{ bp.abbr }}-end`
- `.align-items{{ bp.abbr }}-center`
- `.align-items{{ bp.abbr }}-baseline`
- `.align-items{{ bp.abbr }}-stretch`{% endfor %}


## Align self

Use `align-self` utilities on flexbox items to individually change their alignment on the cross axis (the y-axis to start, x-axis if `flex-direction: column`). Choose from the same options as `align-items`: `start`, `end`, `center`, `baseline`, or `stretch` (browser default).

<div class="afd-example">
  <div class="d-flex afd-highlight mb-3" style="height: 100px">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="align-self-start p-2 afd-highlight">Aligned flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
  <div class="d-flex afd-highlight mb-3" style="height: 100px">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="align-self-end p-2 afd-highlight">Aligned flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
  <div class="d-flex afd-highlight mb-3" style="height: 100px">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="align-self-center p-2 afd-highlight">Aligned flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
  <div class="d-flex afd-highlight mb-3" style="height: 100px">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="align-self-baseline p-2 afd-highlight">Aligned flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
  <div class="d-flex afd-highlight" style="height: 100px">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="align-self-stretch p-2 afd-highlight">Aligned flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
</div>

{% highlight 'html' %}
<div class="align-self-start">Aligned flex item</div>
<div class="align-self-end">Aligned flex item</div>
<div class="align-self-center">Aligned flex item</div>
<div class="align-self-baseline">Aligned flex item</div>
<div class="align-self-stretch">Aligned flex item</div>
{% endhighlight %}

Responsive variations also exist for `align-self`.

{% for bp in breakpoints %}
- `.align-self{{ bp.abbr }}-start`
- `.align-self{{ bp.abbr }}-end`
- `.align-self{{ bp.abbr }}-center`
- `.align-self{{ bp.abbr }}-baseline`
- `.align-self{{ bp.abbr }}-stretch`{% endfor %}


## Fill

Use `.flex-fill` on a series of sibling elements to make them take up all the available horizontal space, in proportion to their content.

{% example %}
<div class="d-flex afd-highlight">
  <div class="p-2 flex-fill afd-highlight">Flex item with a lot of content</div>
  <div class="p-2 flex-fill afd-highlight">Flex item</div>
  <div class="p-2 flex-fill afd-highlight">Flex item</div>
</div>
{% endexample %}

Responsive variations also exist for `flex-fill`.

{% for bp in breakpoints %}
- `.flex{{ bp.abbr }}-fill`{% endfor %}


## Grow and shrink

Use `.flex-grow-1` to let an item grow to fill the available space, and `.flex-shrink-1` to let it shrink when needed. `.flex-grow-0` and `.flex-shrink-0` turn these off.

{% example %}
<div class="d-flex afd-highlight mb-3">
  <div class="p-2 flex-grow-1 afd-highlight">Flex item</div>
  <div class="p-2 afd-highlight">Flex item</div>
  <div class="p-2 afd-highlight">Third flex item</div>
</div>
<div class="d-flex afd-highlight">
  <div class="p-2 w-100 afd-highlight">Flex item</div>
  <div class="p-2 flex-shrink-1 afd-highlight">Flex item</div>
</div>
{% endexample %}

Responsive variations also exist for `flex-grow` and `flex-shrink`.

{% for bp in breakpoints %}
- `.flex{{ bp.abbr }}-grow-0`, `.flex{{ bp.abbr }}-grow-1`
- `.flex{{ bp.abbr }}-shrink-0`, `.flex{{ bp.abbr }}-shrink-1`{% endfor %}


## Auto margins

Mixing flex alignment with auto margins gives you more control over item placement. Below are three examples of controlling flex items via auto margins: default (no auto margin), pushing two items to the end (`.me-auto`), and pushing two items to the start (`.ms-auto`).

{% example %}
<div class="d-flex afd-highlight mb-3">
  <div class="p-2 afd-highlight">Flex item</div>
  <div class="p-2 afd-highlight">Flex item</div>
  <div class="p-2 afd-highlight">Flex item</div>
</div>

<div class="d-flex afd-highlight mb-3">
  <div class="me-auto p-2 afd-highlight">Flex item</div>
  <div class="p-2 afd-highlight">Flex item</div>
  <div class="p-2 afd-highlight">Flex item</div>
</div>

<div class="d-flex afd-highlight">
  <div class="p-2 afd-highlight">Flex item</div>
  <div class="p-2 afd-highlight">Flex item</div>
  <div class="ms-auto p-2 afd-highlight">Flex item</div>
</div>
{% endexample %}

### With align-items

Move one flex item to the top or bottom of a container by mixing `align-items`, `flex-direction: column`, and `margin-top: auto` or `margin-bottom: auto`.

{% example %}
<div class="d-flex align-items-start flex-column afd-highlight mb-3" style="height: 200px;">
  <div class="mb-auto p-2 afd-highlight">Flex item</div>
  <div class="p-2 afd-highlight">Flex item</div>
  <div class="p-2 afd-highlight">Flex item</div>
</div>

<div class="d-flex align-items-end flex-column afd-highlight mb-3" style="height: 200px;">
  <div class="p-2 afd-highlight">Flex item</div>
  <div class="p-2 afd-highlight">Flex item</div>
  <div class="mt-auto p-2 afd-highlight">Flex item</div>
</div>
{% endexample %}


## Wrap

Change how flex items wrap in a flex container. Choose from no wrapping at all (the browser default) with `.flex-nowrap`, wrapping with `.flex-wrap`, or reverse wrapping with `.flex-wrap-reverse`.

<div class="afd-example">
  <div class="d-flex flex-nowrap afd-highlight">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
</div>
{% highlight 'html' %}
<div class="d-flex flex-nowrap">
  ...
</div>
{% endhighlight %}

<div class="afd-example">
  <div class="d-flex flex-wrap afd-highlight">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
</div>
{% highlight 'html' %}
<div class="d-flex flex-wrap">
  ...
</div>
{% endhighlight %}

<div class="afd-example">
  <div class="d-flex flex-wrap-reverse afd-highlight">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
</div>
{% highlight 'html' %}
<div class="d-flex flex-wrap-reverse">
  ...
</div>
{% endhighlight %}

Responsive variations also exist for `flex-wrap`.

{% for bp in breakpoints %}
- `.flex{{ bp.abbr }}-nowrap`
- `.flex{{ bp.abbr }}-wrap`
- `.flex{{ bp.abbr }}-wrap-reverse`{% endfor %}


## Order

Change the _visual_ order of flex items with `order` utilities. `.order-0` through `.order-5` set an explicit order, and `.order-first` and `.order-last` move an item to the start or end. For other values, add custom CSS.

The visual order doesn't change the order screen readers and keyboard users follow, which is the source order. Use these classes for small layout adjustments, not to put content in a different reading order.

{% example %}
<div class="d-flex flex-nowrap afd-highlight">
  <div class="order-last p-2 afd-highlight">First flex item</div>
  <div class="p-2 afd-highlight">Second flex item</div>
  <div class="order-first p-2 afd-highlight">Third flex item</div>
</div>
{% endexample %}

v1's `.flex-first`, `.flex-last`, and `.flex-unordered` are now `.order-first`, `.order-last`, and `.order-0`.

Responsive variations also exist for `order`.

{% for bp in breakpoints %}
- `.order{{ bp.abbr }}-first`, `.order{{ bp.abbr }}-last`
- `.order{{ bp.abbr }}-0` through `.order{{ bp.abbr }}-5`{% endfor %}


## Align content

Use `align-content` utilities on flexbox containers to align flex items *together* on the cross axis. Choose from `start` (browser default), `end`, `center`, `between`, `around`, or `stretch`. To demonstrate these utilities, we've enforced `flex-wrap: wrap` and increased the number of flex items.

**Heads up!** This property has no effect on single rows of flex items.

<div class="afd-example">
  <div class="d-flex align-content-start flex-wrap afd-highlight mb-3" style="height: 200px">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
</div>
{% highlight 'html' %}
<div class="d-flex align-content-start flex-wrap">
  ...
</div>
{% endhighlight %}

<div class="afd-example">
  <div class="d-flex align-content-end flex-wrap afd-highlight mb-3" style="height: 200px">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
</div>
{% highlight 'html' %}
<div class="d-flex align-content-end flex-wrap">...</div>
{% endhighlight %}

<div class="afd-example">
  <div class="d-flex align-content-center flex-wrap afd-highlight mb-3" style="height: 200px">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
</div>
{% highlight 'html' %}
<div class="d-flex align-content-center flex-wrap">...</div>
{% endhighlight %}

<div class="afd-example">
  <div class="d-flex align-content-between flex-wrap afd-highlight mb-3" style="height: 200px">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
</div>
{% highlight 'html' %}
<div class="d-flex align-content-between flex-wrap">...</div>
{% endhighlight %}

<div class="afd-example">
  <div class="d-flex align-content-around flex-wrap afd-highlight mb-3" style="height: 200px">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
</div>
{% highlight 'html' %}
<div class="d-flex align-content-around flex-wrap">...</div>
{% endhighlight %}

<div class="afd-example">
  <div class="d-flex align-content-stretch flex-wrap afd-highlight mb-3" style="height: 200px">
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
    <div class="p-2 afd-highlight">Flex item</div>
  </div>
</div>
{% highlight 'html' %}
<div class="d-flex align-content-stretch flex-wrap">...</div>
{% endhighlight %}

Responsive variations also exist for `align-content`.

{% for bp in breakpoints %}
- `.align-content{{ bp.abbr }}-start`
- `.align-content{{ bp.abbr }}-end`
- `.align-content{{ bp.abbr }}-center`
- `.align-content{{ bp.abbr }}-between`
- `.align-content{{ bp.abbr }}-around`
- `.align-content{{ bp.abbr }}-stretch`{% endfor %}

For space between flex items, use the [gap utilities]({{ '/utilities/spacing' | url }}#gap) on the container, or [stacks]({{ '/utilities/stacks' | url }}) for a vertical or horizontal layout in one class. Flexbox also replaces v1's media object; see the [migration guide]({{ '/migration' | url }}).
