---
layout: docs
title: Accordion
description: Build vertically collapsing accordions in combination with Athena's collapse JavaScript.
tags: components
---

Build vertically collapsing accordions with the [collapse]({{ '/components/collapse' | url }}) JavaScript. Accordions are new in v2, and replace v1's pattern of building accordions out of cards.


## Contents

{:toc}


## How it works

The accordion uses collapse internally to make each item collapsible. Each `.accordion-button` toggle targets an `.accordion-collapse` panel, and each panel names the accordion as its `data-bs-parent`, so opening one item closes the others.

Athena styles accordion toggles in bold. When an item is open, its toggle gets a Bold Gold rule along the bottom edge, so the open item is clear at a glance.


## Example

Click the accordions below to expand and collapse the accordion content.

{% example %}
<div class="accordion" id="accordionExample">
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
        Accordion item #1
      </button>
    </h2>
    <div id="collapseOne" class="accordion-collapse collapse show" data-bs-parent="#accordionExample">
      <div class="accordion-body">
        <strong>This is the first item's accordion body.</strong> It is shown by default. Each item's body can hold any HTML, though the transition does limit overflow.
      </div>
    </div>
  </div>
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
        Accordion item #2
      </button>
    </h2>
    <div id="collapseTwo" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div class="accordion-body">
        <strong>This is the second item's accordion body.</strong> It is hidden by default until the collapse plugin adds the classes that show it.
      </div>
    </div>
  </div>
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
        Accordion item #3
      </button>
    </h2>
    <div id="collapseThree" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
      <div class="accordion-body">
        <strong>This is the third item's accordion body.</strong> It is hidden by default until the collapse plugin adds the classes that show it.
      </div>
    </div>
  </div>
</div>
{% endexample %}

Pick the heading level for `.accordion-header` that fits the page outline. The examples here use `<h2>`.


### Flush

Add `.accordion-flush` to remove the outer borders, so the accordion sits edge to edge with its parent container.

{% example %}
<div class="accordion accordion-flush" id="accordionFlushExample">
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
        Accordion item #1
      </button>
    </h2>
    <div id="flush-collapseOne" class="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div class="accordion-body">Placeholder content for this accordion. This is the first item's accordion body.</div>
    </div>
  </div>
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
        Accordion item #2
      </button>
    </h2>
    <div id="flush-collapseTwo" class="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div class="accordion-body">Placeholder content for this accordion. This is the second item's accordion body.</div>
    </div>
  </div>
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree">
        Accordion item #3
      </button>
    </h2>
    <div id="flush-collapseThree" class="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div class="accordion-body">Placeholder content for this accordion. This is the third item's accordion body.</div>
    </div>
  </div>
</div>
{% endexample %}


### Always open

Leave out the `data-bs-parent` attribute on each `.accordion-collapse` to keep items open when another item is opened.

{% example %}
<div class="accordion" id="accordionPanelsStayOpenExample">
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#panelsStayOpen-collapseOne" aria-expanded="true" aria-controls="panelsStayOpen-collapseOne">
        Accordion item #1
      </button>
    </h2>
    <div id="panelsStayOpen-collapseOne" class="accordion-collapse collapse show">
      <div class="accordion-body">
        <strong>This is the first item's accordion body.</strong> It stays open when you open another item.
      </div>
    </div>
  </div>
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#panelsStayOpen-collapseTwo" aria-expanded="false" aria-controls="panelsStayOpen-collapseTwo">
        Accordion item #2
      </button>
    </h2>
    <div id="panelsStayOpen-collapseTwo" class="accordion-collapse collapse">
      <div class="accordion-body">
        <strong>This is the second item's accordion body.</strong> It stays open when you open another item.
      </div>
    </div>
  </div>
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#panelsStayOpen-collapseThree" aria-expanded="false" aria-controls="panelsStayOpen-collapseThree">
        Accordion item #3
      </button>
    </h2>
    <div id="panelsStayOpen-collapseThree" class="accordion-collapse collapse">
      <div class="accordion-body">
        <strong>This is the third item's accordion body.</strong> It stays open when you open another item.
      </div>
    </div>
  </div>
</div>
{% endexample %}


## Accessibility

Each `.accordion-button` is a `<button>`, so it is focusable and responds to Enter and Space. Keep `aria-expanded` and `aria-controls` on each button; the collapse plugin updates `aria-expanded` as items open and close. Set `aria-expanded="true"` on the button of any item that starts open with `.show`, and add `.collapsed` and `aria-expanded="false"` to the rest.

### Keyboard navigation

Athena adds keyboard navigation that Bootstrap does not provide. Within an accordion whose panels share a `data-bs-parent`:

- **Up Arrow and Down Arrow** move focus to the previous or next accordion button.
- **Home and End** move focus to the first or last accordion button.

Tab still moves focus through the buttons and into any focusable content in an open panel. The arrow-key behavior depends on `data-bs-parent`, so it does not apply to [always open](#always-open) accordions. It is included in Athena's JavaScript and needs no setup. See [collapse]({{ '/components/collapse' | url }}#keyboard-navigation) for how it applies to other collapse toggles.


## JavaScript

Accordions use the collapse plugin. See the [collapse usage docs]({{ '/components/collapse' | url }}#usage) for its options, methods, and events.
