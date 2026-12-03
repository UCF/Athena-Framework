---
layout: docs
title: Stretched Links
description: Make a whole element or component clickable by "stretching" a nested link with Bootstrap's stretched link helper.
tags: utilities
---

Stretched links make a whole component clickable without wrapping it in a link. Screen readers announce only the link text, not the entire block. `.stretched-link` is Bootstrap 5's helper; Athena v1 shipped its own version, and v2 uses Bootstrap's.

Add `.stretched-link` to a link to make its [containing block](https://developer.mozilla.org/en-US/docs/Web/CSS/Containing_block#Identifying_the_containing_block) clickable via a `::after` pseudo element. In most cases, this means that an element with `position: relative;` that contains a link with the `.stretched-link` class is clickable. Please note that given [how CSS `position` works](https://www.w3.org/TR/CSS21/visuren.html#propdef-position), `.stretched-link` cannot be mixed with most table elements.

Avoid other links or controls inside a stretched link's containing block. If you need them, give them `position: relative` and a higher `z-index` (for example, `.position-relative .z-2`) so they sit above the stretched link.


## Contents

{:toc}


## Examples

### Cards
Cards have `position: relative` by default, so you can add `.stretched-link` to a link in a card with no other changes.

{% example %}
<div class="card" style="width: 18rem;">
    <img src="https://picsum.photos/id/1011/288/170" class="card-img-top" alt="">
    <div class="card-body">
        <strong class="card-title d-block">Card with stretched link</strong>
        <p class="card-text">
            This entire card should be clickable thanks to the stretched link below.
        </p>
        <a href="#" class="btn btn-primary stretched-link">Go somewhere</a>
    </div>
</div>
{% endexample %}

### With rows and columns
Grid columns aren't positioned in Bootstrap 5, unlike v1, so a stretched link in a column stretches to the nearest positioned ancestor. Add `.position-relative` to the element that should be clickable, such as the row. If a column has been positioned elsewhere in your CSS, reset it with `.position-static`.

{% example %}
<div class="row mt-4 position-relative">
    <div class="col-3">
        <img src="https://picsum.photos/id/1011/250/150" class="img-fluid" alt="">
    </div>
    <div class="col-9">
        <strong class="d-block mb-2">
            <a href="#" class="stretched-link">Columns with stretched link</a>
        </strong>
        <p>
            All content in this row is clickable, because the row has <code>.position-relative</code>.
        </p>
    </div>
</div>
{% endexample %}


## Identifying the containing block
If a stretched link doesn't seem to work, the [containing block](https://developer.mozilla.org/en-US/docs/Web/CSS/Containing_block#Identifying_the_containing_block) will probably be the cause. These CSS properties make an element the containing block:

<ul>
    <li>A <code>position</code> value other than <code>static</code></li>
    <li>A <code>transform</code> or <code>perspective</code> value other than <code>none</code></li>
    <li>A <code>will-change</code> value of <code>transform</code> or <code>perspective</code></li>
    <li>A <code>filter</code> value other than <code>none</code>, or a <code>will-change</code> value of <code>filter</code>. Athena's <a href="{{ '/utilities/filters' | url }}">filter classes</a> count.</li>
</ul>

{% example %}
<div class="card" style="width: 18rem;">
    <img src="https://picsum.photos/id/1011/288/170" class="card-img-top" alt="">
    <div class="card-body">
        <strong class="card-title d-block">Card with stretched links</strong>
        <p class="card-text">
            Some quick example text to build on the card title and make up the bulk of the card's content.
        </p>
        <p class="card-text">
            <a href="#" class="stretched-link link-danger" style="position: relative;">
                Stretched link will not work here, because <code>position: relative</code> is added to the link
            </a>
        </p>
        <p class="card-text bg-body-tertiary" style="transform: rotate(0);">
            This <a href="#" class="stretched-link">stretched link</a> will not spread because a transform is applied to the parent <code>&lt;p&gt;</code>.
        </p>
    </div>
</div>
{% endexample %}

When a component has a single destination, use a stretched link rather than wrapping the whole component in `<a>`. For links that contain several block-level elements, see the [text decoration utilities]({{ '/utilities/typography' | url }}#text-decoration).
