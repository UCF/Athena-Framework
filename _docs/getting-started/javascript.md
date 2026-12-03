---
layout: docs
title: JavaScript
description: Learn about Athena's JavaScript—how to include it, our data and programmatic API options, and more.
tags: getting-started
date: 2020-01-05 # for ordering purposes only
---

Athena's JavaScript is Bootstrap 5.3's plugins plus a small amount of Athena's own code, bundled into a single file. Learn how to include it and how to use its data attribute and programmatic APIs.


## Contents

{:toc}


## What's included

`framework.min.js` bundles these Bootstrap plugins, along with [Popper](https://popper.js.org/) for positioning dropdowns, popovers and tooltips:

- Alert, Button, Collapse, Dropdown, Modal, Offcanvas, Popover, ScrollSpy, Tab, Toast and Tooltip

Athena intentionally leaves out Bootstrap's carousel. The UCF brand guidelines prohibit rotating sliders and carousels.

Athena adds one behavior of its own: **keyboard navigation between related collapse toggles.** In an [accordion]({{ '/components/accordion' | url }}), or any group of collapse toggles whose targets share a `data-bs-parent`, the up and down arrow keys move focus between toggles and Home and End jump to the first and last.


## Dependencies

None. Athena v2 does not require jQuery, and Popper is bundled. Don't load Bootstrap's own JavaScript or a separate copy of Popper alongside Athena.

{% callout 'info' %}
#### jQuery is optional and deprecated
If jQuery happens to be on the page, Bootstrap also registers each plugin with it (for example, `$('#myModal').modal('show')`). This bridge exists for older code only. It is not documented further, and it goes away in Athena v3, when Bootstrap 6 drops it.
{% endcallout %}


## Data attributes

Most of Athena's JavaScript can be enabled and configured through HTML alone, using `data-bs-*` attributes. This is the preferred way to use it.

{% highlight 'html' %}
<button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#myModal">
  Launch modal
</button>
{% endhighlight %}

Only use **one set of data attributes on a single element.** For example, you can't trigger a tooltip and a modal from the same button; wrap the button in another element instead.

{% callout 'warning' %}
#### v1 attributes don't work in v2
Athena v1 used `data-toggle`, `data-target`, `data-dismiss` and so on. v2 requires the `data-bs-` prefix. Sites that can't update their markup right away can load the optional [v1 compatibility shim]({{ '/migration' | url }}#compatibility-layer).
{% endcallout %}


## Programmatic API

Every plugin is available on the global `bootstrap` object. Create an instance with the plugin's constructor, or get an existing one with `getInstance()` or `getOrCreateInstance()`:

{% highlight 'js' %}
const modalElement = document.getElementById('myModal');
const modal = bootstrap.Modal.getOrCreateInstance(modalElement, { keyboard: false });
modal.show();
{% endhighlight %}

Options can also be set with data attributes; options passed in JavaScript take precedence.

### Opt-in plugins

For performance reasons, tooltips and popovers are not initialized automatically. Initialize them yourself:

{% highlight 'js' %}
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));
document.querySelectorAll('[data-bs-toggle="popover"]').forEach((el) => new bootstrap.Popover(el));
{% endhighlight %}

### Asynchronous methods

Methods that start a transition, such as `show()` and `hide()`, return immediately, before the transition finishes. Listen for the corresponding event (for example `shown.bs.modal`) to act once it completes.


## Events

Most plugins fire events at the start and end of their actions: an infinitive form (`show`) when an action starts and a past participle form (`shown`) when it finishes. Infinitive events support [`preventDefault()`](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault), which stops the action before it starts.

{% highlight 'js' %}
const myModal = document.getElementById('myModal');

myModal.addEventListener('show.bs.modal', (event) => {
  if (!data) {
    event.preventDefault(); // stops the modal from being shown
  }
});
{% endhighlight %}


## Sanitizer

Tooltips and popovers sanitize any HTML passed to them using Bootstrap's built-in allow list. See [Bootstrap's sanitizer documentation](https://getbootstrap.com/docs/5.3/getting-started/javascript/#sanitizer) to adjust it.


## When JavaScript is disabled

Components that depend on JavaScript don't fall back gracefully when it's disabled. If that matters for your audience, use [`<noscript>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/noscript) to explain the situation, and/or provide your own fallbacks.

For full details of each plugin's options, methods and events, see the page for that component and [Bootstrap's JavaScript documentation](https://getbootstrap.com/docs/5.3/getting-started/javascript/).
