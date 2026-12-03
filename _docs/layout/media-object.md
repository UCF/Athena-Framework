---
layout: docs
title: Media object
description: Bootstrap 5 removed the media object. Build the same pattern in Athena with flex utilities.
tags: layout
---

The [media object](http://www.stubbornella.org/content/2010/06/25/the-media-object-saves-hundreds-of-lines-of-code/) places media, such as an image or icon, alongside content that doesn't wrap around it. It's the pattern behind comment threads, staff listings, and news teasers.

Bootstrap 5 removed the `.media` and `.media-body` classes, so Athena v2 no longer ships them. You can build the same layout with [flex utilities]({{ '/utilities/flexbox' | url }}) and [spacing utilities]({{ '/utilities/spacing' | url }}). The v1 class names are aliased in the opt-in compatibility stylesheet; see the [migration guide]({{ '/migration' | url }}).


## Contents

{:toc}


## Example

Replace `.media` with `.d-flex`, wrap the media in `.flex-shrink-0` so it keeps its size, and replace `.media-body` with `.flex-grow-1 .ms-3`.

{% example %}
<div class="d-flex">
  <div class="flex-shrink-0">
    <img data-src="holder.js/64x64" alt="">
  </div>
  <div class="flex-grow-1 ms-3">
    <h5 class="mt-0">Media heading</h5>
    Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.
  </div>
</div>
{% endexample %}

| v1 | v2 |
| --- | --- |
| `.media` | `.d-flex` |
| Media element (`.d-flex .mr-3`) | Wrapper with `.flex-shrink-0` |
| `.media-body` | `.flex-grow-1 .ms-3` |

Use an empty `alt` when the image is decorative, as in these examples. If the image carries information the text doesn't, describe it.


## Nesting

Nest a second flex layout inside the content of the first.

{% example %}
<div class="d-flex">
  <div class="flex-shrink-0">
    <img data-src="holder.js/64x64" alt="">
  </div>
  <div class="flex-grow-1 ms-3">
    <h5 class="mt-0">Media heading</h5>
    <p>Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.</p>

    <div class="d-flex mt-3">
      <div class="flex-shrink-0">
        <img data-src="holder.js/64x64" alt="">
      </div>
      <div class="flex-grow-1 ms-3">
        <h5 class="mt-0">Nested media heading</h5>
        <p>Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla.</p>
      </div>
    </div>
  </div>
</div>
{% endexample %}


## Alignment

Media aligns to the top by default. Add `.align-items-center` or `.align-items-end` to the flex container to center it or align it to the bottom of the content.

{% example %}
<div class="d-flex align-items-center">
  <div class="flex-shrink-0">
    <img data-src="holder.js/64x64" alt="">
  </div>
  <div class="flex-grow-1 ms-3">
    <h5 class="mt-0">Center-aligned media</h5>
    <p>Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.</p>
    <p class="mb-0">Donec sed odio dui. Nullam quis risus eget urna mollis ornare vel eu leo. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p>
  </div>
</div>
{% endexample %}

{% example %}
<div class="d-flex align-items-end">
  <div class="flex-shrink-0">
    <img data-src="holder.js/64x64" alt="">
  </div>
  <div class="flex-grow-1 ms-3">
    <h5 class="mt-0">Bottom-aligned media</h5>
    <p>Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.</p>
    <p class="mb-0">Donec sed odio dui. Nullam quis risus eget urna mollis ornare vel eu leo. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.</p>
  </div>
</div>
{% endexample %}


## Order

To put the media after the content, change the order in the HTML and swap `.ms-3` for `.me-3` on the content.

{% example %}
<div class="d-flex">
  <div class="flex-grow-1 me-3">
    <h5 class="mt-0 mb-1">Media object</h5>
    Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla. Donec lacinia congue felis in faucibus.
  </div>
  <div class="flex-shrink-0">
    <img data-src="holder.js/64x64" alt="">
  </div>
</div>
{% endexample %}


## Media list

The same classes work on list items. Add `.list-unstyled` to the `<ul>` or `<ol>` to remove the bullets, then add `.d-flex` to each `<li>`.

{% example %}
<ul class="list-unstyled">
  <li class="d-flex">
    <div class="flex-shrink-0">
      <img data-src="holder.js/64x64" alt="">
    </div>
    <div class="flex-grow-1 ms-3">
      <h5 class="mt-0 mb-1">List-based media object</h5>
      Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla.
    </div>
  </li>
  <li class="d-flex my-4">
    <div class="flex-shrink-0">
      <img data-src="holder.js/64x64" alt="">
    </div>
    <div class="flex-grow-1 ms-3">
      <h5 class="mt-0 mb-1">List-based media object</h5>
      Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla.
    </div>
  </li>
  <li class="d-flex">
    <div class="flex-shrink-0">
      <img data-src="holder.js/64x64" alt="">
    </div>
    <div class="flex-grow-1 ms-3">
      <h5 class="mt-0 mb-1">List-based media object</h5>
      Cras sit amet nibh libero, in gravida nulla. Nulla vel metus scelerisque ante sollicitudin. Cras purus odio, vestibulum in vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla.
    </div>
  </li>
</ul>
{% endexample %}
